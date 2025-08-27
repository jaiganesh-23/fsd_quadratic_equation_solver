 document.getElementById('quadraticForm').addEventListener('submit', function(e) {
            e.preventDefault();
            solveQuadratic();
        });

        // Update equation display as user types
        document.addEventListener('input', function(e) {
            if (e.target.matches('#coeffA, #coeffB, #coeffC')) {
                updateEquationDisplay();
            }
        });

        function updateEquationDisplay() {
            const a = document.getElementById('coeffA').value || 'a';
            const b = document.getElementById('coeffB').value || 'b';
            const c = document.getElementById('coeffC').value || 'c';
            
            let equation = '';
            
            // Handle coefficient a
            if (a === '1') equation += 'x²';
            else if (a === '-1') equation += '-x²';
            else equation += `${a}x²`;
            
            // Handle coefficient b
            if (b) {
                const bNum = parseFloat(b);
                if (bNum > 0) equation += ' + ';
                else equation += ' ';
                
                if (Math.abs(bNum) === 1) {
                    equation += bNum > 0 ? 'x' : '-x';
                } else {
                    equation += `${b}x`;
                }
            } else {
                equation += ' + bx';
            }
            
            // Handle coefficient c
            if (c) {
                const cNum = parseFloat(c);
                if (cNum > 0) equation += ' + ';
                else equation += ' ';
                equation += c;
            } else {
                equation += ' + c';
            }
            
            equation += ' = 0';
            document.getElementById('equationDisplay').textContent = equation;
        }

        function solveQuadratic() {
            const a = parseFloat(document.getElementById('coeffA').value);
            const b = parseFloat(document.getElementById('coeffB').value) || 0;
            const c = parseFloat(document.getElementById('coeffC').value) || 0;
            
            const resultDiv = document.getElementById('result');
            const resultTitle = document.getElementById('resultTitle');
            const resultContent = document.getElementById('resultContent');
            
            // Check if 'a' is zero
            if (a === 0) {
                showError('Invalid equation: coefficient "a" cannot be zero for a quadratic equation.');
                return;
            }
            
            // Calculate discriminant
            const discriminant = b * b - 4 * a * c;
            
            let content = '';
            
            // Add discriminant information
            content += `<div class="discriminant-info">`;
            content += `<strong>Discriminant (Δ):</strong> b² - 4ac = ${b}² - 4(${a})(${c}) = ${discriminant.toFixed(4)}`;
            content += `</div>`;
            
            if (discriminant > 0) {
                // Two distinct real roots
                const root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
                const root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
                
                resultTitle.textContent = 'Two Real Solutions';
                content += `<div class="solution"><strong>x₁ =</strong> ${root1.toFixed(6)}</div>`;
                content += `<div class="solution"><strong>x₂ =</strong> ${root2.toFixed(6)}</div>`;
                content += `<p><em>Since Δ > 0, the equation has two distinct real roots.</em></p>`;
                
            } else if (discriminant === 0) {
                // One repeated real root
                const root = -b / (2 * a);
                
                resultTitle.textContent = 'One Real Solution (Repeated Root)';
                content += `<div class="solution"><strong>x =</strong> ${root.toFixed(6)}</div>`;
                content += `<p><em>Since Δ = 0, the equation has one repeated real root.</em></p>`;
                
            } else {
                // Complex roots
                const realPart = -b / (2 * a);
                const imaginaryPart = Math.sqrt(-discriminant) / (2 * a);
                
                resultTitle.textContent = 'Two Complex Solutions';
                content += `<div class="solution"><strong>x₁ =</strong> ${realPart.toFixed(6)} + ${imaginaryPart.toFixed(6)}i</div>`;
                content += `<div class="solution"><strong>x₂ =</strong> ${realPart.toFixed(6)} - ${imaginaryPart.toFixed(6)}i</div>`;
                content += `<p><em>Since Δ < 0, the equation has two complex conjugate roots.</em></p>`;
            }
            
            resultContent.innerHTML = content;
            resultDiv.className = 'result success';
            resultDiv.style.display = 'block';
        }
        
        function showError(message) {
            const resultDiv = document.getElementById('result');
            const resultTitle = document.getElementById('resultTitle');
            const resultContent = document.getElementById('resultContent');
            
            resultTitle.textContent = 'Error';
            resultContent.innerHTML = `<p>${message}</p>`;
            resultDiv.className = 'result error';
            resultDiv.style.display = 'block';
        }
        
        // Initialize equation display
        updateEquationDisplay();