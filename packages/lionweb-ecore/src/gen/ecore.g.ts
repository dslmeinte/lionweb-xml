/*
 * language's metadata:
 *     name:    Ecore
 *     version: 1
 *     key:     Ecore
 *     id:      Ecore
 */


import * as $lwClassCore from "@lionweb/class-core"
import * as $lwCore from "@lionweb/core"
import * as $lwJson from "@lionweb/json"

export class EcoreBase implements $lwClassCore.ILanguageBase {

    private readonly _language: $lwCore.Language = new $lwCore.Language("Ecore", "1", "Ecore", "Ecore")
    get language(): $lwCore.Language {
        this.ensureWiredUp()
        return this._language
    }

    public readonly _EObject = new $lwCore.Concept(this._language, "EObject", "Ecore-EObject", "Ecore-EObject", $lwCore.ConceptModifier.concrete)
    get EObject(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EObject
    }
    private readonly _EObject_idXmi = new $lwCore.Property(this._EObject, "idXmi", "Ecore-EObject-idXmi", "Ecore-EObject-idXmi").isOptional()
    get EObject_idXmi(): $lwCore.Property {
        this.ensureWiredUp()
        return this._EObject_idXmi
    }

    public readonly _EModelElement = new $lwCore.Concept(this._language, "EModelElement", "Ecore-EModelElement", "Ecore-EModelElement", $lwCore.ConceptModifier.abstract)
    get EModelElement(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EModelElement
    }
    private readonly _EModelElement_eAnnotations = new $lwCore.Containment(this._EModelElement, "eAnnotations", "Ecore-EModelElement-eAnnotations", "Ecore-EModelElement-eAnnotations").isOptional().isMultiple()
    get EModelElement_eAnnotations(): $lwCore.Containment {
        this.ensureWiredUp()
        return this._EModelElement_eAnnotations
    }

    public readonly _ENamedElement = new $lwCore.Concept(this._language, "ENamedElement", "Ecore-ENamedElement", "Ecore-ENamedElement", $lwCore.ConceptModifier.abstract)
    get ENamedElement(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._ENamedElement
    }

    public readonly _EAnnotation = new $lwCore.Concept(this._language, "EAnnotation", "Ecore-EAnnotation", "Ecore-EAnnotation", $lwCore.ConceptModifier.concrete)
    get EAnnotation(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EAnnotation
    }
    private readonly _EAnnotation_source = new $lwCore.Property(this._EAnnotation, "source", "Ecore-EAnnotation-source", "Ecore-EAnnotation-source")
    get EAnnotation_source(): $lwCore.Property {
        this.ensureWiredUp()
        return this._EAnnotation_source
    }
    private readonly _EAnnotation_details = new $lwCore.Containment(this._EAnnotation, "details", "Ecore-EAnnotation-details", "Ecore-EAnnotation-details").isOptional().isMultiple()
    get EAnnotation_details(): $lwCore.Containment {
        this.ensureWiredUp()
        return this._EAnnotation_details
    }

    public readonly _EPackage = new $lwCore.Concept(this._language, "EPackage", "Ecore-EPackage", "Ecore-EPackage", $lwCore.ConceptModifier.concrete)
    get EPackage(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EPackage
    }
    private readonly _EPackage_nsURI = new $lwCore.Property(this._EPackage, "nsURI", "Ecore-EPackage-nsURI", "Ecore-EPackage-nsURI")
    get EPackage_nsURI(): $lwCore.Property {
        this.ensureWiredUp()
        return this._EPackage_nsURI
    }
    private readonly _EPackage_nsPrefix = new $lwCore.Property(this._EPackage, "nsPrefix", "Ecore-EPackage-nsPrefix", "Ecore-EPackage-nsPrefix")
    get EPackage_nsPrefix(): $lwCore.Property {
        this.ensureWiredUp()
        return this._EPackage_nsPrefix
    }
    private readonly _EPackage_eClassifiers = new $lwCore.Containment(this._EPackage, "eClassifiers", "Ecore-EPackage-eClassifiers", "Ecore-EPackage-eClassifiers").isOptional().isMultiple()
    get EPackage_eClassifiers(): $lwCore.Containment {
        this.ensureWiredUp()
        return this._EPackage_eClassifiers
    }
    private readonly _EPackage_eSubPackages = new $lwCore.Containment(this._EPackage, "eSubPackages", "Ecore-EPackage-eSubPackages", "Ecore-EPackage-eSubPackages").isOptional().isMultiple()
    get EPackage_eSubPackages(): $lwCore.Containment {
        this.ensureWiredUp()
        return this._EPackage_eSubPackages
    }

    public readonly _EClassifier = new $lwCore.Concept(this._language, "EClassifier", "Ecore-EClassifier", "Ecore-EClassifier", $lwCore.ConceptModifier.abstract)
    get EClassifier(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EClassifier
    }

    public readonly _EEnumLiteral = new $lwCore.Concept(this._language, "EEnumLiteral", "Ecore-EEnumLiteral", "Ecore-EEnumLiteral", $lwCore.ConceptModifier.concrete)
    get EEnumLiteral(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EEnumLiteral
    }
    private readonly _EEnumLiteral_value = new $lwCore.Property(this._EEnumLiteral, "value", "Ecore-EEnumLiteral-value", "Ecore-EEnumLiteral-value")
    get EEnumLiteral_value(): $lwCore.Property {
        this.ensureWiredUp()
        return this._EEnumLiteral_value
    }

    public readonly _ETypedElement = new $lwCore.Concept(this._language, "ETypedElement", "Ecore-ETypedElement", "Ecore-ETypedElement", $lwCore.ConceptModifier.abstract)
    get ETypedElement(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._ETypedElement
    }
    private readonly _ETypedElement_lowerBound = new $lwCore.Property(this._ETypedElement, "lowerBound", "Ecore-ETypedElement-lowerBound", "Ecore-ETypedElement-lowerBound")
    get ETypedElement_lowerBound(): $lwCore.Property {
        this.ensureWiredUp()
        return this._ETypedElement_lowerBound
    }
    private readonly _ETypedElement_upperBound = new $lwCore.Property(this._ETypedElement, "upperBound", "Ecore-ETypedElement-upperBound", "Ecore-ETypedElement-upperBound").isOptional()
    get ETypedElement_upperBound(): $lwCore.Property {
        this.ensureWiredUp()
        return this._ETypedElement_upperBound
    }
    private readonly _ETypedElement_eType = new $lwCore.Reference(this._ETypedElement, "eType", "Ecore-ETypedElement-eType", "Ecore-ETypedElement-eType").isOptional()
    get ETypedElement_eType(): $lwCore.Reference {
        this.ensureWiredUp()
        return this._ETypedElement_eType
    }

    public readonly _EClass = new $lwCore.Concept(this._language, "EClass", "Ecore-EClass", "Ecore-EClass", $lwCore.ConceptModifier.concrete)
    get EClass(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EClass
    }
    private readonly _EClass_abstract = new $lwCore.Property(this._EClass, "abstract", "Ecore-EClass-abstract", "Ecore-EClass-abstract")
    get EClass_abstract(): $lwCore.Property {
        this.ensureWiredUp()
        return this._EClass_abstract
    }
    private readonly _EClass_interface = new $lwCore.Property(this._EClass, "interface", "Ecore-EClass-interface", "Ecore-EClass-interface")
    get EClass_interface(): $lwCore.Property {
        this.ensureWiredUp()
        return this._EClass_interface
    }
    private readonly _EClass_eStructuralFeatures = new $lwCore.Containment(this._EClass, "eStructuralFeatures", "Ecore-EClass-eStructuralFeatures", "Ecore-EClass-eStructuralFeatures").isOptional().isMultiple()
    get EClass_eStructuralFeatures(): $lwCore.Containment {
        this.ensureWiredUp()
        return this._EClass_eStructuralFeatures
    }
    private readonly _EClass_eSuperTypes = new $lwCore.Reference(this._EClass, "eSuperTypes", "Ecore-EClass-eSuperTypes", "Ecore-EClass-eSuperTypes").isOptional().isMultiple()
    get EClass_eSuperTypes(): $lwCore.Reference {
        this.ensureWiredUp()
        return this._EClass_eSuperTypes
    }

    public readonly _EDataType = new $lwCore.Concept(this._language, "EDataType", "Ecore-EDataType", "Ecore-EDataType", $lwCore.ConceptModifier.concrete)
    get EDataType(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EDataType
    }

    public readonly _EStructuralFeature = new $lwCore.Concept(this._language, "EStructuralFeature", "Ecore-EStructuralFeature", "Ecore-EStructuralFeature", $lwCore.ConceptModifier.abstract)
    get EStructuralFeature(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EStructuralFeature
    }

    public readonly _EEnum = new $lwCore.Concept(this._language, "EEnum", "Ecore-EEnum", "Ecore-EEnum", $lwCore.ConceptModifier.concrete)
    get EEnum(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EEnum
    }
    private readonly _EEnum_eLiterals = new $lwCore.Containment(this._EEnum, "eLiterals", "Ecore-EEnum-eLiterals", "Ecore-EEnum-eLiterals").isOptional().isMultiple()
    get EEnum_eLiterals(): $lwCore.Containment {
        this.ensureWiredUp()
        return this._EEnum_eLiterals
    }

    public readonly _EAttribute = new $lwCore.Concept(this._language, "EAttribute", "Ecore-EAttribute", "Ecore-EAttribute", $lwCore.ConceptModifier.concrete)
    get EAttribute(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EAttribute
    }

    public readonly _EReference = new $lwCore.Concept(this._language, "EReference", "Ecore-EReference", "Ecore-EReference", $lwCore.ConceptModifier.concrete)
    get EReference(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EReference
    }
    private readonly _EReference_containmentXsi = new $lwCore.Property(this._EReference, "containmentXsi", "Ecore-EReference-containmentXsi", "Ecore-EReference-containmentXsi")
    get EReference_containmentXsi(): $lwCore.Property {
        this.ensureWiredUp()
        return this._EReference_containmentXsi
    }

    public readonly _EStringToStringMapEntry = new $lwCore.Concept(this._language, "EStringToStringMapEntry", "Ecore-EStringToStringMapEntry", "Ecore-EStringToStringMapEntry", $lwCore.ConceptModifier.concrete)
    get EStringToStringMapEntry(): $lwCore.Concept {
        this.ensureWiredUp()
        return this._EStringToStringMapEntry
    }
    private readonly _EStringToStringMapEntry_key = new $lwCore.Property(this._EStringToStringMapEntry, "key", "Ecore-EStringToStringMapEntry-key", "Ecore-EStringToStringMapEntry-key")
    get EStringToStringMapEntry_key(): $lwCore.Property {
        this.ensureWiredUp()
        return this._EStringToStringMapEntry_key
    }
    private readonly _EStringToStringMapEntry_value = new $lwCore.Property(this._EStringToStringMapEntry, "value", "Ecore-EStringToStringMapEntry-value", "Ecore-EStringToStringMapEntry-value")
    get EStringToStringMapEntry_value(): $lwCore.Property {
        this.ensureWiredUp()
        return this._EStringToStringMapEntry_value
    }

    private _wiredUp: boolean = false
    private ensureWiredUp() {
        if (this._wiredUp) {
            return
        }
        this._language.havingEntities(this._EObject, this._EModelElement, this._ENamedElement, this._EAnnotation, this._EPackage, this._EClassifier, this._EEnumLiteral, this._ETypedElement, this._EClass, this._EDataType, this._EStructuralFeature, this._EEnum, this._EAttribute, this._EReference, this._EStringToStringMapEntry)
        this._EObject.havingFeatures(this._EObject_idXmi)
        this._EObject_idXmi.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String).isOptional()
        this._EModelElement.extends = this._EObject
        this._EModelElement.havingFeatures(this._EModelElement_eAnnotations)
        this._EModelElement_eAnnotations.ofType(this._EAnnotation)
        this._ENamedElement.extends = this._EModelElement
        this._ENamedElement.implementing($lwClassCore.LionCore_builtinsBase.INSTANCE._INamed)
        this._EAnnotation.extends = this._EModelElement
        this._EAnnotation.havingFeatures(this._EAnnotation_source, this._EAnnotation_details)
        this._EAnnotation_source.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String)
        this._EAnnotation_details.ofType(this._EStringToStringMapEntry)
        this._EPackage.extends = this._ENamedElement
        this._EPackage.havingFeatures(this._EPackage_nsURI, this._EPackage_nsPrefix, this._EPackage_eClassifiers, this._EPackage_eSubPackages)
        this._EPackage_nsURI.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String)
        this._EPackage_nsPrefix.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String)
        this._EPackage_eClassifiers.ofType(this._EClassifier)
        this._EPackage_eSubPackages.ofType(this._EPackage)
        this._EClassifier.extends = this._ENamedElement
        this._EEnumLiteral.extends = this._ENamedElement
        this._EEnumLiteral.havingFeatures(this._EEnumLiteral_value)
        this._EEnumLiteral_value.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String)
        this._ETypedElement.extends = this._ENamedElement
        this._ETypedElement.havingFeatures(this._ETypedElement_lowerBound, this._ETypedElement_upperBound, this._ETypedElement_eType)
        this._ETypedElement_lowerBound.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Integer)
        this._ETypedElement_upperBound.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Integer).isOptional()
        this._ETypedElement_eType.ofType(this._EClassifier)
        this._EClass.extends = this._EClassifier
        this._EClass.havingFeatures(this._EClass_abstract, this._EClass_interface, this._EClass_eStructuralFeatures, this._EClass_eSuperTypes)
        this._EClass_abstract.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean)
        this._EClass_interface.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean)
        this._EClass_eStructuralFeatures.ofType(this._EStructuralFeature)
        this._EClass_eSuperTypes.ofType(this._EClass)
        this._EDataType.extends = this._EClassifier
        this._EStructuralFeature.extends = this._ETypedElement
        this._EEnum.extends = this._EDataType
        this._EEnum.havingFeatures(this._EEnum_eLiterals)
        this._EEnum_eLiterals.ofType(this._EEnumLiteral)
        this._EAttribute.extends = this._EStructuralFeature
        this._EReference.extends = this._EStructuralFeature
        this._EReference.havingFeatures(this._EReference_containmentXsi)
        this._EReference_containmentXsi.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean)
        this._EStringToStringMapEntry.havingFeatures(this._EStringToStringMapEntry_key, this._EStringToStringMapEntry_value)
        this._EStringToStringMapEntry_key.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String)
        this._EStringToStringMapEntry_value.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String)
        this._wiredUp = true
    }

    factory(receiveDelta?: $lwClassCore.DeltaReceiver): $lwClassCore.NodeBaseFactory {
        return (classifier: $lwCore.Classifier, id: $lwJson.LionWebId) => {
            switch (classifier.key) {
                case this._EObject.key: return EObject.create(id, receiveDelta)
                case this._EAnnotation.key: return EAnnotation.create(id, receiveDelta)
                case this._EPackage.key: return EPackage.create(id, receiveDelta)
                case this._EEnumLiteral.key: return EEnumLiteral.create(id, receiveDelta)
                case this._EClass.key: return EClass.create(id, receiveDelta)
                case this._EDataType.key: return EDataType.create(id, receiveDelta)
                case this._EEnum.key: return EEnum.create(id, receiveDelta)
                case this._EAttribute.key: return EAttribute.create(id, receiveDelta)
                case this._EReference.key: return EReference.create(id, receiveDelta)
                case this._EStringToStringMapEntry.key: return EStringToStringMapEntry.create(id, receiveDelta)
                default: {
                    const {language} = classifier
                    throw new Error(`can't instantiate ${classifier.name} (key=${classifier.key}): classifier is not known in language ${language.name} (key=${language.key}, version=${language.version})`)
                }
            }
        }
    }

    enumLiteralFrom<EnumType>(enumerationLiteral: $lwCore.EnumerationLiteral): EnumType {
        const {enumeration} = enumerationLiteral
        const {language} = enumeration
        throw new Error(`enumeration with key ${enumeration.key} is not known in language ${language.name} (key=${language.key}, version=${language.version})`)
    }

    public static readonly INSTANCE = new EcoreBase()
}


export class EObject extends $lwClassCore.NodeBase {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EObject {
        return new EObject(EcoreBase.INSTANCE.EObject, id, receiveDelta, parentInfo)
    }

    private readonly _idXmi: $lwClassCore.OptionalPropertyValueManager<string>
    get idXmi(): string | undefined {
        return this._idXmi.get()
    }
    set idXmi(newValue: string | undefined) {
        this._idXmi.set(newValue)
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._idXmi = new $lwClassCore.OptionalPropertyValueManager<string>(EcoreBase.INSTANCE.EObject_idXmi, this)
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        if (property.key === EcoreBase.INSTANCE.EObject_idXmi.key) {
            return this._idXmi
        }
        return super.getPropertyValueManager(property)
    }
}

export abstract class EModelElement extends EObject {

    private readonly _eAnnotations: $lwClassCore.OptionalMultiContainmentValueManager<EAnnotation>
    get eAnnotations(): EAnnotation[] {
        return this._eAnnotations.get()
    }
    addEAnnotations(newValue: EAnnotation) {
        this._eAnnotations.add(newValue)
    }
    removeEAnnotations(valueToRemove: EAnnotation) {
        this._eAnnotations.remove(valueToRemove)
    }
    addEAnnotationsAtIndex(newValue: EAnnotation, index: number) {
        this._eAnnotations.insertAtIndex(newValue, index)
    }
    replaceEAnnotationsAtIndex(movedChild: EAnnotation, newIndex: number) {
        this._eAnnotations.replaceAtIndex(movedChild, newIndex)
    }
    moveEAnnotations(oldIndex: number, indexOffset: number) {
        this._eAnnotations.move(oldIndex, indexOffset)
    }
    moveAndReplaceEAnnotations(oldIndex: number, indexOffset: number) {
        this._eAnnotations.moveAndReplace(oldIndex, indexOffset)
    }

    protected constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._eAnnotations = new $lwClassCore.OptionalMultiContainmentValueManager<EAnnotation>(EcoreBase.INSTANCE.EModelElement_eAnnotations, this)
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === EcoreBase.INSTANCE.EModelElement_eAnnotations.key) {
            return this._eAnnotations
        }
        return super.getContainmentValueManager(containment)
    }
}

export abstract class ENamedElement extends EModelElement implements $lwClassCore.INamed {

    private readonly _name: $lwClassCore.RequiredPropertyValueManager<string>
    get name(): string {
        return this._name.get()
    }
    set name(newValue: string) {
        this._name.set(newValue)
    }

    protected constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._name = new $lwClassCore.RequiredPropertyValueManager<string>($lwClassCore.LionCore_builtinsBase.INSTANCE.INamed_name, this)
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        if (property.key === $lwClassCore.LionCore_builtinsBase.INSTANCE.INamed_name.key) {
            return this._name
        }
        return super.getPropertyValueManager(property)
    }
}

export class EAnnotation extends EModelElement {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EAnnotation {
        return new EAnnotation(EcoreBase.INSTANCE.EAnnotation, id, receiveDelta, parentInfo)
    }

    private readonly _source: $lwClassCore.RequiredPropertyValueManager<string>
    get source(): string {
        return this._source.get()
    }
    set source(newValue: string) {
        this._source.set(newValue)
    }

    private readonly _details: $lwClassCore.OptionalMultiContainmentValueManager<EStringToStringMapEntry>
    get details(): EStringToStringMapEntry[] {
        return this._details.get()
    }
    addDetails(newValue: EStringToStringMapEntry) {
        this._details.add(newValue)
    }
    removeDetails(valueToRemove: EStringToStringMapEntry) {
        this._details.remove(valueToRemove)
    }
    addDetailsAtIndex(newValue: EStringToStringMapEntry, index: number) {
        this._details.insertAtIndex(newValue, index)
    }
    replaceDetailsAtIndex(movedChild: EStringToStringMapEntry, newIndex: number) {
        this._details.replaceAtIndex(movedChild, newIndex)
    }
    moveDetails(oldIndex: number, indexOffset: number) {
        this._details.move(oldIndex, indexOffset)
    }
    moveAndReplaceDetails(oldIndex: number, indexOffset: number) {
        this._details.moveAndReplace(oldIndex, indexOffset)
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._source = new $lwClassCore.RequiredPropertyValueManager<string>(EcoreBase.INSTANCE.EAnnotation_source, this)
        this._details = new $lwClassCore.OptionalMultiContainmentValueManager<EStringToStringMapEntry>(EcoreBase.INSTANCE.EAnnotation_details, this)
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        if (property.key === EcoreBase.INSTANCE.EAnnotation_source.key) {
            return this._source
        }
        return super.getPropertyValueManager(property)
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === EcoreBase.INSTANCE.EAnnotation_details.key) {
            return this._details
        }
        return super.getContainmentValueManager(containment)
    }
}

export class EPackage extends ENamedElement {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EPackage {
        return new EPackage(EcoreBase.INSTANCE.EPackage, id, receiveDelta, parentInfo)
    }

    private readonly _nsURI: $lwClassCore.RequiredPropertyValueManager<string>
    get nsURI(): string {
        return this._nsURI.get()
    }
    set nsURI(newValue: string) {
        this._nsURI.set(newValue)
    }

    private readonly _nsPrefix: $lwClassCore.RequiredPropertyValueManager<string>
    get nsPrefix(): string {
        return this._nsPrefix.get()
    }
    set nsPrefix(newValue: string) {
        this._nsPrefix.set(newValue)
    }

    private readonly _eClassifiers: $lwClassCore.OptionalMultiContainmentValueManager<EClassifier>
    get eClassifiers(): EClassifier[] {
        return this._eClassifiers.get()
    }
    addEClassifiers(newValue: EClassifier) {
        this._eClassifiers.add(newValue)
    }
    removeEClassifiers(valueToRemove: EClassifier) {
        this._eClassifiers.remove(valueToRemove)
    }
    addEClassifiersAtIndex(newValue: EClassifier, index: number) {
        this._eClassifiers.insertAtIndex(newValue, index)
    }
    replaceEClassifiersAtIndex(movedChild: EClassifier, newIndex: number) {
        this._eClassifiers.replaceAtIndex(movedChild, newIndex)
    }
    moveEClassifiers(oldIndex: number, indexOffset: number) {
        this._eClassifiers.move(oldIndex, indexOffset)
    }
    moveAndReplaceEClassifiers(oldIndex: number, indexOffset: number) {
        this._eClassifiers.moveAndReplace(oldIndex, indexOffset)
    }

    private readonly _eSubPackages: $lwClassCore.OptionalMultiContainmentValueManager<EPackage>
    get eSubPackages(): EPackage[] {
        return this._eSubPackages.get()
    }
    addESubPackages(newValue: EPackage) {
        this._eSubPackages.add(newValue)
    }
    removeESubPackages(valueToRemove: EPackage) {
        this._eSubPackages.remove(valueToRemove)
    }
    addESubPackagesAtIndex(newValue: EPackage, index: number) {
        this._eSubPackages.insertAtIndex(newValue, index)
    }
    replaceESubPackagesAtIndex(movedChild: EPackage, newIndex: number) {
        this._eSubPackages.replaceAtIndex(movedChild, newIndex)
    }
    moveESubPackages(oldIndex: number, indexOffset: number) {
        this._eSubPackages.move(oldIndex, indexOffset)
    }
    moveAndReplaceESubPackages(oldIndex: number, indexOffset: number) {
        this._eSubPackages.moveAndReplace(oldIndex, indexOffset)
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._nsURI = new $lwClassCore.RequiredPropertyValueManager<string>(EcoreBase.INSTANCE.EPackage_nsURI, this)
        this._nsPrefix = new $lwClassCore.RequiredPropertyValueManager<string>(EcoreBase.INSTANCE.EPackage_nsPrefix, this)
        this._eClassifiers = new $lwClassCore.OptionalMultiContainmentValueManager<EClassifier>(EcoreBase.INSTANCE.EPackage_eClassifiers, this)
        this._eSubPackages = new $lwClassCore.OptionalMultiContainmentValueManager<EPackage>(EcoreBase.INSTANCE.EPackage_eSubPackages, this)
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case EcoreBase.INSTANCE.EPackage_nsURI.key: return this._nsURI
            case EcoreBase.INSTANCE.EPackage_nsPrefix.key: return this._nsPrefix
            default: return super.getPropertyValueManager(property)
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        switch (containment.key) {
            case EcoreBase.INSTANCE.EPackage_eClassifiers.key: return this._eClassifiers
            case EcoreBase.INSTANCE.EPackage_eSubPackages.key: return this._eSubPackages
            default: return super.getContainmentValueManager(containment)
        }
    }
}

export abstract class EClassifier extends ENamedElement {
}

export class EEnumLiteral extends ENamedElement {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EEnumLiteral {
        return new EEnumLiteral(EcoreBase.INSTANCE.EEnumLiteral, id, receiveDelta, parentInfo)
    }

    private readonly _value: $lwClassCore.RequiredPropertyValueManager<string>
    get value(): string {
        return this._value.get()
    }
    set value(newValue: string) {
        this._value.set(newValue)
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._value = new $lwClassCore.RequiredPropertyValueManager<string>(EcoreBase.INSTANCE.EEnumLiteral_value, this)
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        if (property.key === EcoreBase.INSTANCE.EEnumLiteral_value.key) {
            return this._value
        }
        return super.getPropertyValueManager(property)
    }
}

export abstract class ETypedElement extends ENamedElement {

    private readonly _lowerBound: $lwClassCore.RequiredPropertyValueManager<number>
    get lowerBound(): number {
        return this._lowerBound.get()
    }
    set lowerBound(newValue: number) {
        this._lowerBound.set(newValue)
    }

    private readonly _upperBound: $lwClassCore.OptionalPropertyValueManager<number>
    get upperBound(): number | undefined {
        return this._upperBound.get()
    }
    set upperBound(newValue: number | undefined) {
        this._upperBound.set(newValue)
    }

    private readonly _eType: $lwClassCore.OptionalSingleReferenceValueManager<EClassifier>
    get eType(): $lwCore.SingleRef<EClassifier> | undefined {
        return this._eType.get()
    }
    set eType(newValue: $lwCore.SingleRef<EClassifier> | undefined) {
        this._eType.set(newValue)
    }

    protected constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._lowerBound = new $lwClassCore.RequiredPropertyValueManager<number>(EcoreBase.INSTANCE.ETypedElement_lowerBound, this)
        this._upperBound = new $lwClassCore.OptionalPropertyValueManager<number>(EcoreBase.INSTANCE.ETypedElement_upperBound, this)
        this._eType = new $lwClassCore.OptionalSingleReferenceValueManager<EClassifier>(EcoreBase.INSTANCE.ETypedElement_eType, this)
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case EcoreBase.INSTANCE.ETypedElement_lowerBound.key: return this._lowerBound
            case EcoreBase.INSTANCE.ETypedElement_upperBound.key: return this._upperBound
            default: return super.getPropertyValueManager(property)
        }
    }

    override getReferenceValueManager(reference: $lwCore.Reference): $lwClassCore.ReferenceValueManager<$lwCore.Node> {
        if (reference.key === EcoreBase.INSTANCE.ETypedElement_eType.key) {
            return this._eType
        }
        return super.getReferenceValueManager(reference)
    }
}

export class EClass extends EClassifier {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EClass {
        return new EClass(EcoreBase.INSTANCE.EClass, id, receiveDelta, parentInfo)
    }

    private readonly _abstract: $lwClassCore.RequiredPropertyValueManager<boolean>
    get abstract(): boolean {
        return this._abstract.get()
    }
    set abstract(newValue: boolean) {
        this._abstract.set(newValue)
    }

    private readonly _interface: $lwClassCore.RequiredPropertyValueManager<boolean>
    get interface(): boolean {
        return this._interface.get()
    }
    set interface(newValue: boolean) {
        this._interface.set(newValue)
    }

    private readonly _eStructuralFeatures: $lwClassCore.OptionalMultiContainmentValueManager<EStructuralFeature>
    get eStructuralFeatures(): EStructuralFeature[] {
        return this._eStructuralFeatures.get()
    }
    addEStructuralFeatures(newValue: EStructuralFeature) {
        this._eStructuralFeatures.add(newValue)
    }
    removeEStructuralFeatures(valueToRemove: EStructuralFeature) {
        this._eStructuralFeatures.remove(valueToRemove)
    }
    addEStructuralFeaturesAtIndex(newValue: EStructuralFeature, index: number) {
        this._eStructuralFeatures.insertAtIndex(newValue, index)
    }
    replaceEStructuralFeaturesAtIndex(movedChild: EStructuralFeature, newIndex: number) {
        this._eStructuralFeatures.replaceAtIndex(movedChild, newIndex)
    }
    moveEStructuralFeatures(oldIndex: number, indexOffset: number) {
        this._eStructuralFeatures.move(oldIndex, indexOffset)
    }
    moveAndReplaceEStructuralFeatures(oldIndex: number, indexOffset: number) {
        this._eStructuralFeatures.moveAndReplace(oldIndex, indexOffset)
    }

    private readonly _eSuperTypes: $lwClassCore.OptionalMultiReferenceValueManager<EClass>
    get eSuperTypes(): $lwCore.MultiRef<EClass> {
        return this._eSuperTypes.get()
    }
    addESuperTypes(newValue: EClass) {
        this._eSuperTypes.add(newValue)
    }
    removeESuperTypes(valueToRemove: EClass) {
        this._eSuperTypes.remove(valueToRemove)
    }
    addESuperTypesAtIndex(newValue: EClass, index: number) {
        this._eSuperTypes.insertAtIndex(newValue, index)
    }
    moveESuperTypes(oldIndex: number, newIndex: number) {
        this._eSuperTypes.move(oldIndex, newIndex)
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._abstract = new $lwClassCore.RequiredPropertyValueManager<boolean>(EcoreBase.INSTANCE.EClass_abstract, this)
        this._interface = new $lwClassCore.RequiredPropertyValueManager<boolean>(EcoreBase.INSTANCE.EClass_interface, this)
        this._eStructuralFeatures = new $lwClassCore.OptionalMultiContainmentValueManager<EStructuralFeature>(EcoreBase.INSTANCE.EClass_eStructuralFeatures, this)
        this._eSuperTypes = new $lwClassCore.OptionalMultiReferenceValueManager<EClass>(EcoreBase.INSTANCE.EClass_eSuperTypes, this)
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case EcoreBase.INSTANCE.EClass_abstract.key: return this._abstract
            case EcoreBase.INSTANCE.EClass_interface.key: return this._interface
            default: return super.getPropertyValueManager(property)
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === EcoreBase.INSTANCE.EClass_eStructuralFeatures.key) {
            return this._eStructuralFeatures
        }
        return super.getContainmentValueManager(containment)
    }

    override getReferenceValueManager(reference: $lwCore.Reference): $lwClassCore.ReferenceValueManager<$lwCore.Node> {
        if (reference.key === EcoreBase.INSTANCE.EClass_eSuperTypes.key) {
            return this._eSuperTypes
        }
        return super.getReferenceValueManager(reference)
    }
}

export class EDataType extends EClassifier {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EDataType {
        return new EDataType(EcoreBase.INSTANCE.EDataType, id, receiveDelta, parentInfo)
    }
}

export abstract class EStructuralFeature extends ETypedElement {
}

export class EEnum extends EDataType {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EEnum {
        return new EEnum(EcoreBase.INSTANCE.EEnum, id, receiveDelta, parentInfo)
    }

    private readonly _eLiterals: $lwClassCore.OptionalMultiContainmentValueManager<EEnumLiteral>
    get eLiterals(): EEnumLiteral[] {
        return this._eLiterals.get()
    }
    addELiterals(newValue: EEnumLiteral) {
        this._eLiterals.add(newValue)
    }
    removeELiterals(valueToRemove: EEnumLiteral) {
        this._eLiterals.remove(valueToRemove)
    }
    addELiteralsAtIndex(newValue: EEnumLiteral, index: number) {
        this._eLiterals.insertAtIndex(newValue, index)
    }
    replaceELiteralsAtIndex(movedChild: EEnumLiteral, newIndex: number) {
        this._eLiterals.replaceAtIndex(movedChild, newIndex)
    }
    moveELiterals(oldIndex: number, indexOffset: number) {
        this._eLiterals.move(oldIndex, indexOffset)
    }
    moveAndReplaceELiterals(oldIndex: number, indexOffset: number) {
        this._eLiterals.moveAndReplace(oldIndex, indexOffset)
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._eLiterals = new $lwClassCore.OptionalMultiContainmentValueManager<EEnumLiteral>(EcoreBase.INSTANCE.EEnum_eLiterals, this)
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === EcoreBase.INSTANCE.EEnum_eLiterals.key) {
            return this._eLiterals
        }
        return super.getContainmentValueManager(containment)
    }
}

export class EAttribute extends EStructuralFeature {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EAttribute {
        return new EAttribute(EcoreBase.INSTANCE.EAttribute, id, receiveDelta, parentInfo)
    }
}

export class EReference extends EStructuralFeature {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EReference {
        return new EReference(EcoreBase.INSTANCE.EReference, id, receiveDelta, parentInfo)
    }

    private readonly _containmentXsi: $lwClassCore.RequiredPropertyValueManager<boolean>
    get containmentXsi(): boolean {
        return this._containmentXsi.get()
    }
    set containmentXsi(newValue: boolean) {
        this._containmentXsi.set(newValue)
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._containmentXsi = new $lwClassCore.RequiredPropertyValueManager<boolean>(EcoreBase.INSTANCE.EReference_containmentXsi, this)
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        if (property.key === EcoreBase.INSTANCE.EReference_containmentXsi.key) {
            return this._containmentXsi
        }
        return super.getPropertyValueManager(property)
    }
}

export class EStringToStringMapEntry extends $lwClassCore.NodeBase {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EStringToStringMapEntry {
        return new EStringToStringMapEntry(EcoreBase.INSTANCE.EStringToStringMapEntry, id, receiveDelta, parentInfo)
    }

    private readonly _key: $lwClassCore.RequiredPropertyValueManager<string>
    get key(): string {
        return this._key.get()
    }
    set key(newValue: string) {
        this._key.set(newValue)
    }

    private readonly _value: $lwClassCore.RequiredPropertyValueManager<string>
    get value(): string {
        return this._value.get()
    }
    set value(newValue: string) {
        this._value.set(newValue)
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo)
        this._key = new $lwClassCore.RequiredPropertyValueManager<string>(EcoreBase.INSTANCE.EStringToStringMapEntry_key, this)
        this._value = new $lwClassCore.RequiredPropertyValueManager<string>(EcoreBase.INSTANCE.EStringToStringMapEntry_value, this)
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case EcoreBase.INSTANCE.EStringToStringMapEntry_key.key: return this._key
            case EcoreBase.INSTANCE.EStringToStringMapEntry_value.key: return this._value
            default: return super.getPropertyValueManager(property)
        }
    }
}

