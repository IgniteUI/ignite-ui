// The type helpers of infragistics.util: the column type of a value ($.ig.getColType), enums
// ($.ig.util.defEnum, $.ig.Enum), generic types and what a type is assignable from.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.util.jquery'], theme: false });

describe('$.ig.getColType', () => {
    it.each([
        ['a date', new Date(), 'date'],
        ['a number', 1, 'number'],
        ['a string', '1', 'string'],
        ['a boolean', true, 'bool'],
        ['an array', [1, 2, 3], 'object'],
        ['undefined', undefined, 'string'],
    ])('gives the column type of %s', (what, value, type) => {
        expect($.ig.getColType(value)).toBe(type);
    });

    it('does not take an invalid date for a date', () => {
        expect($.ig.getColType(new Date(NaN))).toBe('object');
    });
});

describe('$.ig.util.defEnum', () => {
    const { Enum } = $.ig;

    it('puts the members of an enum on its prototype, and names and parses them', () => {
        const { DayOfWeek } = $.ig;

        expect(DayOfWeek.prototype.wednesday).toBe(3);
        expect(DayOfWeek.prototype.getBox(3).toString()).toBe('Wednesday');
        expect(Enum.prototype.parse(DayOfWeek.prototype.$type, 'wednesday', true).toString()).toBe('Wednesday');
    });

    it('names and parses the members of a flags enum, single flags and combined ones', () => {
        const { NumberStyles } = $.ig;

        expect(NumberStyles.prototype.number).toBe(111);
        expect(NumberStyles.prototype.floatNumber).toBe(167);
        expect(NumberStyles.prototype.getBox(111).toString()).toBe('Number');
        expect(NumberStyles.prototype.getBox(167).toString()).toBe('Float');
        expect(Enum.prototype.parse(NumberStyles.prototype.$type, 'number', true).toString()).toBe('Number');
        expect(Enum.prototype.parse(NumberStyles.prototype.$type, 'float', true).toString()).toBe('Float');
    });

    it('puts the members of a public enum on the type itself', () => {
        $.ig.util.defEnum('UtilSpecPublicEnum', false, true, { Foo: 0, Bar: 1 });
        const { UtilSpecPublicEnum } = $.ig;

        expect(UtilSpecPublicEnum.bar).toBe(1);
        expect(UtilSpecPublicEnum.prototype.bar).toBeUndefined();
        expect(UtilSpecPublicEnum.prototype.getBox(1).toString()).toBe('Bar');
        expect(Enum.prototype.parse(UtilSpecPublicEnum.prototype.$type, 'bar', true).toString()).toBe('Bar');
    });
});

describe('$.ig.Type', () => {
    it('keeps the type arguments of nested generic types', () => {
        const { IList$1, Nullable$1, Number } = $.ig;
        const listOfNullableNumbers = IList$1.prototype.$type.specialize(Nullable$1.prototype.$type.specialize(Number.prototype.$type));

        expect(listOfNullableNumbers.typeArguments[0].typeArguments[0]).toBe(Number.prototype.$type);
    });

    it.each([
        ['Enum', 'Enum', () => [$.ig.Enum, $.ig.Enum]],
        ['Enum', 'DayOfWeek, an enum that derives from it', () => [$.ig.Enum, $.ig.DayOfWeek]],
        ['Object', 'DayOfWeek, which derives from it through Enum', () => [$.ig.Object, $.ig.DayOfWeek]],
        ['IEnumerable', 'IList, which extends it', () => [$.ig.IEnumerable, $.ig.IList]],
        ['IConvertible', 'Enum, which implements it', () => [$.ig.IConvertible, $.ig.Enum]],
    ])('makes %s assignable from %s', (target, source, types) => {
        const [to, from] = types();

        expect(to.prototype.$type.isAssignableFrom(from.prototype.$type)).toBe(true);
    });

    it('makes IComparable<Int32> and IEquatable<Int32> assignable from Int32, which implements them', () => {
        const int32 = $.ig.Int32.prototype.$type;

        expect($.ig.IComparable$1.prototype.$type.specialize(int32).isAssignableFrom(int32)).toBe(true);
        expect($.ig.IEquatable$1.prototype.$type.specialize(int32).isAssignableFrom(int32)).toBe(true);
    });

    it('does not make a type assignable from its base type or from an unrelated type', () => {
        expect($.ig.IList.prototype.$type.isAssignableFrom($.ig.IEnumerable.prototype.$type)).toBe(false);
        expect($.ig.Enum.prototype.$type.isAssignableFrom($.ig.Int32.prototype.$type)).toBe(false);
    });
});
