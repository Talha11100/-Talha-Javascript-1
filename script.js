// Alert Name
document.getElementById("alertName").onclick = () => {
    alert("Talha Iftikhar")
    let statement = 'alert("Talha Iftikhar")'
    document.getElementById("orgStatement").innerText = statement
    // This command clears (Output/Result) field
    let clear = ""
    document.getElementById("output/Result").innerText = clear
}

// AlertNumber
document.getElementById("alertNumbers").onclick = () => {
    alert("7865")
    let statement = 'alert("7865")'
    document.getElementById("orgStatement").innerText = statement
    // This command clears (Output/Result) field
    let clear = ""
    document.getElementById("output/Result").innerText = clear
}

// Show Variable Names
document.getElementById("showVariableNames").onclick = () => {
    let html = "<ul><li>A variable name can't contain any spaces.</li> <li>A variable name can contain only letters, numbers, dollar signs, and underscores.</li> <li>Though a variable name can't be any of JavaScript's keywords, it can contain keywords. For example, <code>userAlert</code> and <code>myVar</code> are legal.</li> <li>Capital letters are fine, but be careful. Variable names are case sensitive. A <code>rose</code> is not a <code>Rose</code>. If you assign the string 'Floribundas' to the variable <code>rose</code>, and then ask JavaScript for the value assigned to <code>Rose</code>, you'll come up empty.</li></ul>"
    document.getElementById("output/Result").innerHTML = html
    // This command clears (Original Statement) field
    let clear = ""
    document.getElementById("orgStatement").innerText = clear
    document.getElementById("output/Result").style.textAlign = 'left'
}

// Show camelCase Examples
document.getElementById("showCamelCase").onclick = () => {
    let html = "<h4>Examples </h4><ul><li><code>user</code></li> <li><code>userResponse</code></li> <li><code>userResponseTime</code></li> <li><code>userResponseTimeLimit</code></li></ul>"
    document.getElementById("output/Result").innerHTML = html
    // This command clears (Original Statement) field
    let clear = ""
    document.getElementById("orgStatement").innerText = clear
    document.getElementById("output/Result").style.textAlign = 'left'
}

// Sum 2 Numbers
document.getElementById("sum2Numbers").onclick = () => {
    let html = "<span>let num1 = 30;</span></br> <span>let num2 = 15;</span></br> <span>let sum = num1 + num2;</span>"
    document.getElementById("orgStatement").innerHTML = html
    let num1 = 30
    let num2 = 15
    let sum = num1 + num2
    document.getElementById("output/Result").innerHTML = sum
    document.getElementById("output/Result").style.textAlign = 'center'
}

// Subtract 2 Numbers
document.getElementById("subtract2Numbers").onclick = () => {
    let html = "<span>let num1 = 55;</span></br> <span>let num2 = 30;</span></br> <span>let subtract = num1 - num2;</span>"
    document.getElementById("orgStatement").innerHTML = html
    let num1 = 55
    let num2 = 30
    let subtract = num1 - num2
    document.getElementById("output/Result").innerHTML = subtract
    document.getElementById("output/Result").style.textAlign = 'center'
}

// Multiply 2 Numbers
document.getElementById("multiply2Numbers").onclick = () => {
    let html = "<span>let num1 = 10;</span></br> <span>let num2 = 30;</span></br> <span>let subtract = num1 * num2;</span>"
    document.getElementById("orgStatement").innerHTML = html
    let num1 = 10
    let num2 = 30
    let multiply = num1 * num2
    document.getElementById("output/Result").innerHTML = multiply
    document.getElementById("output/Result").style.textAlign = 'center'
}

// Divide 2 Numbers
document.getElementById("divide2Numbers").onclick = () => {
    let html = "<span>let num1 = 30;</span></br> <span>let num2 = 10;</span></br> <span>let subtract = num1 / num2;</span>"
    document.getElementById("orgStatement").innerHTML = html
    let num1 = 30
    let num2 = 10
    let divide = num1 / num2
    document.getElementById("output/Result").innerHTML = divide
    document.getElementById("output/Result").style.textAlign = 'center'
}

// Calculate Some Numbers
document.getElementById("calculateSomeNumbers").onclick = () => {
    let html = "<span>let someCalculation = 36 / 6 * 3 + 2 ** 4 - (3 + 5);</span>"
    document.getElementById("orgStatement").innerHTML = html
    let someCalculation = 36 / 6 * 3 + 2 ** 4 - (3 + 5)
    document.getElementById("output/Result").innerHTML = someCalculation
    document.getElementById("output/Result").style.textAlign = 'center'
}

// Button for Clear Statement
document.getElementById("clearStatement").onclick = () => {
    let clear = ""
    document.getElementById("orgStatement").innerText = clear
}

// Button for Clear Output
document.getElementById("clearOutput").onclick = () => {
    let clear = ""
    document.getElementById("output/Result").innerText = clear
}