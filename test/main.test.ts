import { describe, expect, it } from '@jest/globals';
import { findAbjadForChar } from '../src/numeral_mapping';

describe('Abjad numeral mapping', () => {
    it('maps alif to 1', () => {
        expect(findAbjadForChar('\u0627')).toBe(1);
    });
});
