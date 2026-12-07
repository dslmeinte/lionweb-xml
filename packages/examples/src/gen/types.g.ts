/*
 * language's metadata:
 *     name:    types
 *     version: 1
 *     key:     types
 *     id:      types
 */


import * as $lwClassCore from "@lionweb/class-core";
import * as $lwCore from "@lionweb/core";
import * as $lwJson from "@lionweb/json";

export class typesBase implements $lwClassCore.ILanguageBase {

    private readonly _language: $lwCore.Language = new $lwCore.Language("types", "1", "types", "types");
    get language(): $lwCore.Language {
        this.ensureWiredUp();
        return this._language;
    }

    public readonly _Boolean = new $lwCore.PrimitiveType(this._language, "Boolean", "types-Boolean", "types-Boolean");
    get Boolean(): $lwCore.PrimitiveType {
        this.ensureWiredUp();
        return this._Boolean;
    }

    public readonly _Integer = new $lwCore.PrimitiveType(this._language, "Integer", "types-Integer", "types-Integer");
    get Integer(): $lwCore.PrimitiveType {
        this.ensureWiredUp();
        return this._Integer;
    }

    public readonly _Real = new $lwCore.PrimitiveType(this._language, "Real", "types-Real", "types-Real");
    get Real(): $lwCore.PrimitiveType {
        this.ensureWiredUp();
        return this._Real;
    }

    public readonly _String = new $lwCore.PrimitiveType(this._language, "String", "types-String", "types-String");
    get String(): $lwCore.PrimitiveType {
        this.ensureWiredUp();
        return this._String;
    }

    public readonly _UnlimitedNatural = new $lwCore.PrimitiveType(this._language, "UnlimitedNatural", "types-UnlimitedNatural", "types-UnlimitedNatural");
    get UnlimitedNatural(): $lwCore.PrimitiveType {
        this.ensureWiredUp();
        return this._UnlimitedNatural;
    }

    private _wiredUp: boolean = false;
    private ensureWiredUp() {
        if (this._wiredUp) {
            return;
        }
        this._language.havingEntities(this._Boolean, this._Integer, this._Real, this._String, this._UnlimitedNatural);
        this._wiredUp = true;
    }

    factory(_receiveDelta?: $lwClassCore.DeltaReceiver): $lwClassCore.NodeBaseFactory {
        return (classifier: $lwCore.Classifier, _id: $lwJson.LionWebId) => {
            const {language} = classifier;
            throw new Error(`can't instantiate ${classifier.name} (key=${classifier.key}): classifier is not known in language ${language.name} (key=${language.key}, version=${language.version})`);
        }
    }

    enumLiteralFrom<EnumType>(enumerationLiteral: $lwCore.EnumerationLiteral): EnumType {
        const {enumeration} = enumerationLiteral;
        const {language} = enumeration;
        throw new Error(`enumeration with key ${enumeration.key} is not known in language ${language.name} (key=${language.key}, version=${language.version})`);
    }

    public static readonly INSTANCE = new typesBase();
}


export type Boolean = string;

export type Integer = string;

export type Real = string;

export type String = string;

export type UnlimitedNatural = string;

