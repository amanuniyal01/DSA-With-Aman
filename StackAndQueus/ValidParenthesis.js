
const parMap = {
    "(": ")",
    "{": "}",
    "[": "]"
};

const validParenthesis = (str) => {
    let stack = []
    let n = str.length;
    for (let i = 0; i < n; i++) {
        if (parMap[str[i]]) {
            stack.push(str[i])
        }
        else {
            let topElement = stack.pop()
            if (!topElement || str[i] != parMap[topElement])
                return false
        }
    }
    return stack.length === 0;
}
var result = validParenthesis("()[]{}")
console.log("valid parenthesis", result)