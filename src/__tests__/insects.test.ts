import {describe, expect, test} from '@jest/globals';
import {Insect, type position} from "../insects.js";

describe('Insect class', () => {
    test('Created object position is default.', () => {
        const pos: position = {x: 0, y: 0};
        const insect = new Insect("insect");
        expect(insect.getPos()).toStrictEqual(pos);
    });

    test('Created object position is as defined', () => {
        const pos: position = {x: 3, y: 3};
        const insect = new Insect("insect", pos);
        expect(insect.getPos()).toStrictEqual(pos);
    });

    // test('Fail when provide non string as name', () => {
        
        
    //     expect(new Insect(3)).toThrow();
    // })
    
});
