import { divide } from "../src/calculator.js";

describe('Dividing calculation',() => {
    it("Divide two integers", () => {
        expect(divide(2,1)).toBe(2)
    })

    it("Throw an error if a is not numeric", ()=> {
        expect(() => divide('2', 1)).toThrow('Both arguments must be numbers')
    })
})