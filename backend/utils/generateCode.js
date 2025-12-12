const { customAlphabet } = require('nanoid');
// 62 chars. length 6. 62^6 = ~56 billion combinations.
const nanoid = customAlphabet('0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', 6);

const generateCode = () => {
    return nanoid();
}

module.exports = generateCode;
