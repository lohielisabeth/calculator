import { divide } from "../src/calculator.js";

describe('Dividing calculation',() => {
    it("Divide two integers", () => {
        expect(divide(2,1)).toBe(2)
    })

    it("Throw an error if a is not numeric", ()=> {
        expect(() => divide('2', 1)).toThrow('Both arguments must be numbers')
    })

    it("Throw an error if b is not numeric", ()=> {
        expect(() => divide(2, '1')).toThrow('Both arguments must be numbers')
    })

    it("Throw an error if arguments are missing", ()=> {
        expect(() => divide(2)).toThrow('Both arguments must be numbers')
    })

    it("Throw an error if divided by zero", ()=> {
        expect(() => divide(2, 0)).toThrow()
    })
})