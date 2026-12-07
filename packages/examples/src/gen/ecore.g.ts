/*
 * language's metadata:
 *     name:    ecore
 *     version: 1
 *     key:     ecore
 *     id:      ecore
 */


import * as $lwClassCore from "@lionweb/class-core";
import * as $lwCore from "@lionweb/core";
import * as $lwJson from "@lionweb/json";

export class ecoreBase implements $lwClassCore.ILanguageBase {

    private readonly _language: $lwCore.Language = new $lwCore.Language("ecore", "1", "ecore", "ecore");
    get language(): $lwCore.Language {
        this.ensureWiredUp();
        return this._language;
    }

    public readonly _EAnnotation = new $lwCore.Concept(this._language, "EAnnotation", "ecore-EAnnotation", "ecore-EAnnotation", $lwCore.ConceptModifier.concrete);
    get EAnnotation(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EAnnotation;
    }
    private readonly _EAnnotation_source = new $lwCore.Property(this._EAnnotation, "source", "ecore-EAnnotation-source", "ecore-EAnnotation-source");
    get EAnnotation_source(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EAnnotation_source;
    }
    private readonly _EAnnotation_details = new $lwCore.Containment(this._EAnnotation, "details", "ecore-EAnnotation-details", "ecore-EAnnotation-details").isMultiple();
    get EAnnotation_details(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EAnnotation_details;
    }
    private readonly _EAnnotation_eModelElement = new $lwCore.Containment(this._EAnnotation, "eModelElement", "ecore-EAnnotation-eModelElement", "ecore-EAnnotation-eModelElement").isMultiple();
    get EAnnotation_eModelElement(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EAnnotation_eModelElement;
    }
    private readonly _EAnnotation_contents = new $lwCore.Containment(this._EAnnotation, "contents", "ecore-EAnnotation-contents", "ecore-EAnnotation-contents").isMultiple();
    get EAnnotation_contents(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EAnnotation_contents;
    }
    private readonly _EAnnotation_references = new $lwCore.Containment(this._EAnnotation, "references", "ecore-EAnnotation-references", "ecore-EAnnotation-references").isMultiple();
    get EAnnotation_references(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EAnnotation_references;
    }

    public readonly _EAttribute = new $lwCore.Concept(this._language, "EAttribute", "ecore-EAttribute", "ecore-EAttribute", $lwCore.ConceptModifier.concrete);
    get EAttribute(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EAttribute;
    }
    private readonly _EAttribute_iD = new $lwCore.Property(this._EAttribute, "iD", "ecore-EAttribute-iD", "ecore-EAttribute-iD");
    get EAttribute_iD(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EAttribute_iD;
    }
    private readonly _EAttribute_eAttributeType = new $lwCore.Containment(this._EAttribute, "eAttributeType", "ecore-EAttribute-eAttributeType", "ecore-EAttribute-eAttributeType").isMultiple();
    get EAttribute_eAttributeType(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EAttribute_eAttributeType;
    }

    public readonly _EClass = new $lwCore.Concept(this._language, "EClass", "ecore-EClass", "ecore-EClass", $lwCore.ConceptModifier.concrete);
    get EClass(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EClass;
    }
    private readonly _EClass_abstract = new $lwCore.Property(this._EClass, "abstract", "ecore-EClass-abstract", "ecore-EClass-abstract");
    get EClass_abstract(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EClass_abstract;
    }
    private readonly _EClass_interface = new $lwCore.Property(this._EClass, "interface", "ecore-EClass-interface", "ecore-EClass-interface");
    get EClass_interface(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EClass_interface;
    }
    private readonly _EClass_eSuperTypes = new $lwCore.Containment(this._EClass, "eSuperTypes", "ecore-EClass-eSuperTypes", "ecore-EClass-eSuperTypes").isMultiple();
    get EClass_eSuperTypes(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eSuperTypes;
    }
    private readonly _EClass_eOperations = new $lwCore.Containment(this._EClass, "eOperations", "ecore-EClass-eOperations", "ecore-EClass-eOperations").isMultiple();
    get EClass_eOperations(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eOperations;
    }
    private readonly _EClass_eAllAttributes = new $lwCore.Containment(this._EClass, "eAllAttributes", "ecore-EClass-eAllAttributes", "ecore-EClass-eAllAttributes").isMultiple();
    get EClass_eAllAttributes(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eAllAttributes;
    }
    private readonly _EClass_eAllReferences = new $lwCore.Containment(this._EClass, "eAllReferences", "ecore-EClass-eAllReferences", "ecore-EClass-eAllReferences").isMultiple();
    get EClass_eAllReferences(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eAllReferences;
    }
    private readonly _EClass_eReferences = new $lwCore.Containment(this._EClass, "eReferences", "ecore-EClass-eReferences", "ecore-EClass-eReferences").isMultiple();
    get EClass_eReferences(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eReferences;
    }
    private readonly _EClass_eAttributes = new $lwCore.Containment(this._EClass, "eAttributes", "ecore-EClass-eAttributes", "ecore-EClass-eAttributes").isMultiple();
    get EClass_eAttributes(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eAttributes;
    }
    private readonly _EClass_eAllContainments = new $lwCore.Containment(this._EClass, "eAllContainments", "ecore-EClass-eAllContainments", "ecore-EClass-eAllContainments").isMultiple();
    get EClass_eAllContainments(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eAllContainments;
    }
    private readonly _EClass_eAllOperations = new $lwCore.Containment(this._EClass, "eAllOperations", "ecore-EClass-eAllOperations", "ecore-EClass-eAllOperations").isMultiple();
    get EClass_eAllOperations(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eAllOperations;
    }
    private readonly _EClass_eAllStructuralFeatures = new $lwCore.Containment(this._EClass, "eAllStructuralFeatures", "ecore-EClass-eAllStructuralFeatures", "ecore-EClass-eAllStructuralFeatures").isMultiple();
    get EClass_eAllStructuralFeatures(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eAllStructuralFeatures;
    }
    private readonly _EClass_eAllSuperTypes = new $lwCore.Containment(this._EClass, "eAllSuperTypes", "ecore-EClass-eAllSuperTypes", "ecore-EClass-eAllSuperTypes").isMultiple();
    get EClass_eAllSuperTypes(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eAllSuperTypes;
    }
    private readonly _EClass_eIDAttribute = new $lwCore.Containment(this._EClass, "eIDAttribute", "ecore-EClass-eIDAttribute", "ecore-EClass-eIDAttribute").isMultiple();
    get EClass_eIDAttribute(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eIDAttribute;
    }
    private readonly _EClass_eStructuralFeatures = new $lwCore.Containment(this._EClass, "eStructuralFeatures", "ecore-EClass-eStructuralFeatures", "ecore-EClass-eStructuralFeatures").isMultiple();
    get EClass_eStructuralFeatures(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eStructuralFeatures;
    }
    private readonly _EClass_eGenericSuperTypes = new $lwCore.Containment(this._EClass, "eGenericSuperTypes", "ecore-EClass-eGenericSuperTypes", "ecore-EClass-eGenericSuperTypes").isMultiple();
    get EClass_eGenericSuperTypes(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eGenericSuperTypes;
    }
    private readonly _EClass_eAllGenericSuperTypes = new $lwCore.Containment(this._EClass, "eAllGenericSuperTypes", "ecore-EClass-eAllGenericSuperTypes", "ecore-EClass-eAllGenericSuperTypes").isMultiple();
    get EClass_eAllGenericSuperTypes(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClass_eAllGenericSuperTypes;
    }

    public readonly _EClassifier = new $lwCore.Concept(this._language, "EClassifier", "ecore-EClassifier", "ecore-EClassifier", $lwCore.ConceptModifier.abstract);
    get EClassifier(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EClassifier;
    }
    private readonly _EClassifier_instanceClassName = new $lwCore.Property(this._EClassifier, "instanceClassName", "ecore-EClassifier-instanceClassName", "ecore-EClassifier-instanceClassName");
    get EClassifier_instanceClassName(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EClassifier_instanceClassName;
    }
    private readonly _EClassifier_instanceClass = new $lwCore.Property(this._EClassifier, "instanceClass", "ecore-EClassifier-instanceClass", "ecore-EClassifier-instanceClass");
    get EClassifier_instanceClass(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EClassifier_instanceClass;
    }
    private readonly _EClassifier_defaultValue = new $lwCore.Property(this._EClassifier, "defaultValue", "ecore-EClassifier-defaultValue", "ecore-EClassifier-defaultValue");
    get EClassifier_defaultValue(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EClassifier_defaultValue;
    }
    private readonly _EClassifier_instanceTypeName = new $lwCore.Property(this._EClassifier, "instanceTypeName", "ecore-EClassifier-instanceTypeName", "ecore-EClassifier-instanceTypeName");
    get EClassifier_instanceTypeName(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EClassifier_instanceTypeName;
    }
    private readonly _EClassifier_ePackage = new $lwCore.Containment(this._EClassifier, "ePackage", "ecore-EClassifier-ePackage", "ecore-EClassifier-ePackage").isMultiple();
    get EClassifier_ePackage(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClassifier_ePackage;
    }
    private readonly _EClassifier_eTypeParameters = new $lwCore.Containment(this._EClassifier, "eTypeParameters", "ecore-EClassifier-eTypeParameters", "ecore-EClassifier-eTypeParameters").isMultiple();
    get EClassifier_eTypeParameters(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EClassifier_eTypeParameters;
    }

    public readonly _EDataType = new $lwCore.Concept(this._language, "EDataType", "ecore-EDataType", "ecore-EDataType", $lwCore.ConceptModifier.concrete);
    get EDataType(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EDataType;
    }
    private readonly _EDataType_serializable = new $lwCore.Property(this._EDataType, "serializable", "ecore-EDataType-serializable", "ecore-EDataType-serializable");
    get EDataType_serializable(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EDataType_serializable;
    }

    public readonly _EEnum = new $lwCore.Concept(this._language, "EEnum", "ecore-EEnum", "ecore-EEnum", $lwCore.ConceptModifier.concrete);
    get EEnum(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EEnum;
    }
    private readonly _EEnum_eLiterals = new $lwCore.Containment(this._EEnum, "eLiterals", "ecore-EEnum-eLiterals", "ecore-EEnum-eLiterals").isMultiple();
    get EEnum_eLiterals(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EEnum_eLiterals;
    }

    public readonly _EEnumLiteral = new $lwCore.Concept(this._language, "EEnumLiteral", "ecore-EEnumLiteral", "ecore-EEnumLiteral", $lwCore.ConceptModifier.concrete);
    get EEnumLiteral(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EEnumLiteral;
    }
    private readonly _EEnumLiteral_value = new $lwCore.Property(this._EEnumLiteral, "value", "ecore-EEnumLiteral-value", "ecore-EEnumLiteral-value");
    get EEnumLiteral_value(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EEnumLiteral_value;
    }
    private readonly _EEnumLiteral_instance = new $lwCore.Property(this._EEnumLiteral, "instance", "ecore-EEnumLiteral-instance", "ecore-EEnumLiteral-instance");
    get EEnumLiteral_instance(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EEnumLiteral_instance;
    }
    private readonly _EEnumLiteral_literal = new $lwCore.Property(this._EEnumLiteral, "literal", "ecore-EEnumLiteral-literal", "ecore-EEnumLiteral-literal");
    get EEnumLiteral_literal(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EEnumLiteral_literal;
    }
    private readonly _EEnumLiteral_eEnum = new $lwCore.Containment(this._EEnumLiteral, "eEnum", "ecore-EEnumLiteral-eEnum", "ecore-EEnumLiteral-eEnum").isMultiple();
    get EEnumLiteral_eEnum(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EEnumLiteral_eEnum;
    }

    public readonly _EFactory = new $lwCore.Concept(this._language, "EFactory", "ecore-EFactory", "ecore-EFactory", $lwCore.ConceptModifier.concrete);
    get EFactory(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EFactory;
    }
    private readonly _EFactory_ePackage = new $lwCore.Containment(this._EFactory, "ePackage", "ecore-EFactory-ePackage", "ecore-EFactory-ePackage").isMultiple();
    get EFactory_ePackage(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EFactory_ePackage;
    }

    public readonly _EGenericType = new $lwCore.Concept(this._language, "EGenericType", "ecore-EGenericType", "ecore-EGenericType", $lwCore.ConceptModifier.concrete);
    get EGenericType(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EGenericType;
    }
    private readonly _EGenericType_eUpperBound = new $lwCore.Containment(this._EGenericType, "eUpperBound", "ecore-EGenericType-eUpperBound", "ecore-EGenericType-eUpperBound").isMultiple();
    get EGenericType_eUpperBound(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EGenericType_eUpperBound;
    }
    private readonly _EGenericType_eTypeArguments = new $lwCore.Containment(this._EGenericType, "eTypeArguments", "ecore-EGenericType-eTypeArguments", "ecore-EGenericType-eTypeArguments").isMultiple();
    get EGenericType_eTypeArguments(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EGenericType_eTypeArguments;
    }
    private readonly _EGenericType_eRawType = new $lwCore.Containment(this._EGenericType, "eRawType", "ecore-EGenericType-eRawType", "ecore-EGenericType-eRawType").isMultiple();
    get EGenericType_eRawType(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EGenericType_eRawType;
    }
    private readonly _EGenericType_eLowerBound = new $lwCore.Containment(this._EGenericType, "eLowerBound", "ecore-EGenericType-eLowerBound", "ecore-EGenericType-eLowerBound").isMultiple();
    get EGenericType_eLowerBound(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EGenericType_eLowerBound;
    }
    private readonly _EGenericType_eTypeParameter = new $lwCore.Containment(this._EGenericType, "eTypeParameter", "ecore-EGenericType-eTypeParameter", "ecore-EGenericType-eTypeParameter").isMultiple();
    get EGenericType_eTypeParameter(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EGenericType_eTypeParameter;
    }
    private readonly _EGenericType_eClassifier = new $lwCore.Containment(this._EGenericType, "eClassifier", "ecore-EGenericType-eClassifier", "ecore-EGenericType-eClassifier").isMultiple();
    get EGenericType_eClassifier(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EGenericType_eClassifier;
    }

    public readonly _EModelElement = new $lwCore.Concept(this._language, "EModelElement", "ecore-EModelElement", "ecore-EModelElement", $lwCore.ConceptModifier.abstract);
    get EModelElement(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EModelElement;
    }
    private readonly _EModelElement_eAnnotations = new $lwCore.Containment(this._EModelElement, "eAnnotations", "ecore-EModelElement-eAnnotations", "ecore-EModelElement-eAnnotations").isMultiple();
    get EModelElement_eAnnotations(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EModelElement_eAnnotations;
    }

    public readonly _ENamedElement = new $lwCore.Concept(this._language, "ENamedElement", "ecore-ENamedElement", "ecore-ENamedElement", $lwCore.ConceptModifier.abstract);
    get ENamedElement(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._ENamedElement;
    }
    private readonly _ENamedElement_name = new $lwCore.Property(this._ENamedElement, "name", "ecore-ENamedElement-name", "ecore-ENamedElement-name");
    get ENamedElement_name(): $lwCore.Property {
        this.ensureWiredUp();
        return this._ENamedElement_name;
    }

    public readonly _EObject = new $lwCore.Concept(this._language, "EObject", "ecore-EObject", "ecore-EObject", $lwCore.ConceptModifier.concrete);
    get EObject(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EObject;
    }

    public readonly _EOperation = new $lwCore.Concept(this._language, "EOperation", "ecore-EOperation", "ecore-EOperation", $lwCore.ConceptModifier.concrete);
    get EOperation(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EOperation;
    }
    private readonly _EOperation_eContainingClass = new $lwCore.Containment(this._EOperation, "eContainingClass", "ecore-EOperation-eContainingClass", "ecore-EOperation-eContainingClass").isMultiple();
    get EOperation_eContainingClass(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EOperation_eContainingClass;
    }
    private readonly _EOperation_eTypeParameters = new $lwCore.Containment(this._EOperation, "eTypeParameters", "ecore-EOperation-eTypeParameters", "ecore-EOperation-eTypeParameters").isMultiple();
    get EOperation_eTypeParameters(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EOperation_eTypeParameters;
    }
    private readonly _EOperation_eParameters = new $lwCore.Containment(this._EOperation, "eParameters", "ecore-EOperation-eParameters", "ecore-EOperation-eParameters").isMultiple();
    get EOperation_eParameters(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EOperation_eParameters;
    }
    private readonly _EOperation_eExceptions = new $lwCore.Containment(this._EOperation, "eExceptions", "ecore-EOperation-eExceptions", "ecore-EOperation-eExceptions").isMultiple();
    get EOperation_eExceptions(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EOperation_eExceptions;
    }
    private readonly _EOperation_eGenericExceptions = new $lwCore.Containment(this._EOperation, "eGenericExceptions", "ecore-EOperation-eGenericExceptions", "ecore-EOperation-eGenericExceptions").isMultiple();
    get EOperation_eGenericExceptions(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EOperation_eGenericExceptions;
    }

    public readonly _EPackage = new $lwCore.Concept(this._language, "EPackage", "ecore-EPackage", "ecore-EPackage", $lwCore.ConceptModifier.concrete);
    get EPackage(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EPackage;
    }
    private readonly _EPackage_nsURI = new $lwCore.Property(this._EPackage, "nsURI", "ecore-EPackage-nsURI", "ecore-EPackage-nsURI");
    get EPackage_nsURI(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EPackage_nsURI;
    }
    private readonly _EPackage_nsPrefix = new $lwCore.Property(this._EPackage, "nsPrefix", "ecore-EPackage-nsPrefix", "ecore-EPackage-nsPrefix");
    get EPackage_nsPrefix(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EPackage_nsPrefix;
    }
    private readonly _EPackage_eFactoryInstance = new $lwCore.Containment(this._EPackage, "eFactoryInstance", "ecore-EPackage-eFactoryInstance", "ecore-EPackage-eFactoryInstance").isMultiple();
    get EPackage_eFactoryInstance(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EPackage_eFactoryInstance;
    }
    private readonly _EPackage_eClassifiers = new $lwCore.Containment(this._EPackage, "eClassifiers", "ecore-EPackage-eClassifiers", "ecore-EPackage-eClassifiers").isMultiple();
    get EPackage_eClassifiers(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EPackage_eClassifiers;
    }
    private readonly _EPackage_eSubpackages = new $lwCore.Containment(this._EPackage, "eSubpackages", "ecore-EPackage-eSubpackages", "ecore-EPackage-eSubpackages").isMultiple();
    get EPackage_eSubpackages(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EPackage_eSubpackages;
    }
    private readonly _EPackage_eSuperPackage = new $lwCore.Containment(this._EPackage, "eSuperPackage", "ecore-EPackage-eSuperPackage", "ecore-EPackage-eSuperPackage").isMultiple();
    get EPackage_eSuperPackage(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EPackage_eSuperPackage;
    }

    public readonly _EParameter = new $lwCore.Concept(this._language, "EParameter", "ecore-EParameter", "ecore-EParameter", $lwCore.ConceptModifier.concrete);
    get EParameter(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EParameter;
    }
    private readonly _EParameter_eOperation = new $lwCore.Containment(this._EParameter, "eOperation", "ecore-EParameter-eOperation", "ecore-EParameter-eOperation").isMultiple();
    get EParameter_eOperation(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EParameter_eOperation;
    }

    public readonly _EReference = new $lwCore.Concept(this._language, "EReference", "ecore-EReference", "ecore-EReference", $lwCore.ConceptModifier.concrete);
    get EReference(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EReference;
    }
    private readonly _EReference_ecorecontainment = new $lwCore.Property(this._EReference, "ecorecontainment", "ecore-EReference-ecorecontainment", "ecore-EReference-ecorecontainment");
    get EReference_ecorecontainment(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EReference_ecorecontainment;
    }
    private readonly _EReference_container = new $lwCore.Property(this._EReference, "container", "ecore-EReference-container", "ecore-EReference-container");
    get EReference_container(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EReference_container;
    }
    private readonly _EReference_resolveProxies = new $lwCore.Property(this._EReference, "resolveProxies", "ecore-EReference-resolveProxies", "ecore-EReference-resolveProxies");
    get EReference_resolveProxies(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EReference_resolveProxies;
    }
    private readonly _EReference_eOpposite = new $lwCore.Containment(this._EReference, "eOpposite", "ecore-EReference-eOpposite", "ecore-EReference-eOpposite").isMultiple();
    get EReference_eOpposite(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EReference_eOpposite;
    }
    private readonly _EReference_eReferenceType = new $lwCore.Containment(this._EReference, "eReferenceType", "ecore-EReference-eReferenceType", "ecore-EReference-eReferenceType").isMultiple();
    get EReference_eReferenceType(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EReference_eReferenceType;
    }
    private readonly _EReference_eKeys = new $lwCore.Containment(this._EReference, "eKeys", "ecore-EReference-eKeys", "ecore-EReference-eKeys").isMultiple();
    get EReference_eKeys(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EReference_eKeys;
    }

    public readonly _EStringToStringMapEntry = new $lwCore.Concept(this._language, "EStringToStringMapEntry", "ecore-EStringToStringMapEntry", "ecore-EStringToStringMapEntry", $lwCore.ConceptModifier.concrete);
    get EStringToStringMapEntry(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EStringToStringMapEntry;
    }
    private readonly _EStringToStringMapEntry_key = new $lwCore.Property(this._EStringToStringMapEntry, "key", "ecore-EStringToStringMapEntry-key", "ecore-EStringToStringMapEntry-key");
    get EStringToStringMapEntry_key(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EStringToStringMapEntry_key;
    }
    private readonly _EStringToStringMapEntry_value = new $lwCore.Property(this._EStringToStringMapEntry, "value", "ecore-EStringToStringMapEntry-value", "ecore-EStringToStringMapEntry-value");
    get EStringToStringMapEntry_value(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EStringToStringMapEntry_value;
    }

    public readonly _EStructuralFeature = new $lwCore.Concept(this._language, "EStructuralFeature", "ecore-EStructuralFeature", "ecore-EStructuralFeature", $lwCore.ConceptModifier.abstract);
    get EStructuralFeature(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._EStructuralFeature;
    }
    private readonly _EStructuralFeature_changeable = new $lwCore.Property(this._EStructuralFeature, "changeable", "ecore-EStructuralFeature-changeable", "ecore-EStructuralFeature-changeable");
    get EStructuralFeature_changeable(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EStructuralFeature_changeable;
    }
    private readonly _EStructuralFeature_volatile = new $lwCore.Property(this._EStructuralFeature, "volatile", "ecore-EStructuralFeature-volatile", "ecore-EStructuralFeature-volatile");
    get EStructuralFeature_volatile(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EStructuralFeature_volatile;
    }
    private readonly _EStructuralFeature_transient = new $lwCore.Property(this._EStructuralFeature, "transient", "ecore-EStructuralFeature-transient", "ecore-EStructuralFeature-transient");
    get EStructuralFeature_transient(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EStructuralFeature_transient;
    }
    private readonly _EStructuralFeature_defaultValueLiteral = new $lwCore.Property(this._EStructuralFeature, "defaultValueLiteral", "ecore-EStructuralFeature-defaultValueLiteral", "ecore-EStructuralFeature-defaultValueLiteral");
    get EStructuralFeature_defaultValueLiteral(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EStructuralFeature_defaultValueLiteral;
    }
    private readonly _EStructuralFeature_defaultValue = new $lwCore.Property(this._EStructuralFeature, "defaultValue", "ecore-EStructuralFeature-defaultValue", "ecore-EStructuralFeature-defaultValue");
    get EStructuralFeature_defaultValue(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EStructuralFeature_defaultValue;
    }
    private readonly _EStructuralFeature_unsettable = new $lwCore.Property(this._EStructuralFeature, "unsettable", "ecore-EStructuralFeature-unsettable", "ecore-EStructuralFeature-unsettable");
    get EStructuralFeature_unsettable(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EStructuralFeature_unsettable;
    }
    private readonly _EStructuralFeature_derived = new $lwCore.Property(this._EStructuralFeature, "derived", "ecore-EStructuralFeature-derived", "ecore-EStructuralFeature-derived");
    get EStructuralFeature_derived(): $lwCore.Property {
        this.ensureWiredUp();
        return this._EStructuralFeature_derived;
    }
    private readonly _EStructuralFeature_eContainingClass = new $lwCore.Containment(this._EStructuralFeature, "eContainingClass", "ecore-EStructuralFeature-eContainingClass", "ecore-EStructuralFeature-eContainingClass").isMultiple();
    get EStructuralFeature_eContainingClass(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._EStructuralFeature_eContainingClass;
    }

    public readonly _ETypeParameter = new $lwCore.Concept(this._language, "ETypeParameter", "ecore-ETypeParameter", "ecore-ETypeParameter", $lwCore.ConceptModifier.concrete);
    get ETypeParameter(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._ETypeParameter;
    }
    private readonly _ETypeParameter_eBounds = new $lwCore.Containment(this._ETypeParameter, "eBounds", "ecore-ETypeParameter-eBounds", "ecore-ETypeParameter-eBounds").isMultiple();
    get ETypeParameter_eBounds(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._ETypeParameter_eBounds;
    }

    public readonly _ETypedElement = new $lwCore.Concept(this._language, "ETypedElement", "ecore-ETypedElement", "ecore-ETypedElement", $lwCore.ConceptModifier.abstract);
    get ETypedElement(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._ETypedElement;
    }
    private readonly _ETypedElement_ordered = new $lwCore.Property(this._ETypedElement, "ordered", "ecore-ETypedElement-ordered", "ecore-ETypedElement-ordered");
    get ETypedElement_ordered(): $lwCore.Property {
        this.ensureWiredUp();
        return this._ETypedElement_ordered;
    }
    private readonly _ETypedElement_unique = new $lwCore.Property(this._ETypedElement, "unique", "ecore-ETypedElement-unique", "ecore-ETypedElement-unique");
    get ETypedElement_unique(): $lwCore.Property {
        this.ensureWiredUp();
        return this._ETypedElement_unique;
    }
    private readonly _ETypedElement_lowerBound = new $lwCore.Property(this._ETypedElement, "lowerBound", "ecore-ETypedElement-lowerBound", "ecore-ETypedElement-lowerBound");
    get ETypedElement_lowerBound(): $lwCore.Property {
        this.ensureWiredUp();
        return this._ETypedElement_lowerBound;
    }
    private readonly _ETypedElement_upperBound = new $lwCore.Property(this._ETypedElement, "upperBound", "ecore-ETypedElement-upperBound", "ecore-ETypedElement-upperBound");
    get ETypedElement_upperBound(): $lwCore.Property {
        this.ensureWiredUp();
        return this._ETypedElement_upperBound;
    }
    private readonly _ETypedElement_many = new $lwCore.Property(this._ETypedElement, "many", "ecore-ETypedElement-many", "ecore-ETypedElement-many");
    get ETypedElement_many(): $lwCore.Property {
        this.ensureWiredUp();
        return this._ETypedElement_many;
    }
    private readonly _ETypedElement_required = new $lwCore.Property(this._ETypedElement, "required", "ecore-ETypedElement-required", "ecore-ETypedElement-required");
    get ETypedElement_required(): $lwCore.Property {
        this.ensureWiredUp();
        return this._ETypedElement_required;
    }
    private readonly _ETypedElement_eType = new $lwCore.Containment(this._ETypedElement, "eType", "ecore-ETypedElement-eType", "ecore-ETypedElement-eType").isMultiple();
    get ETypedElement_eType(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._ETypedElement_eType;
    }
    private readonly _ETypedElement_eGenericType = new $lwCore.Containment(this._ETypedElement, "eGenericType", "ecore-ETypedElement-eGenericType", "ecore-ETypedElement-eGenericType").isMultiple();
    get ETypedElement_eGenericType(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._ETypedElement_eGenericType;
    }

    private _wiredUp: boolean = false;
    private ensureWiredUp() {
        if (this._wiredUp) {
            return;
        }
        this._language.havingEntities(this._EAnnotation, this._EAttribute, this._EClass, this._EClassifier, this._EDataType, this._EEnum, this._EEnumLiteral, this._EFactory, this._EGenericType, this._EModelElement, this._ENamedElement, this._EObject, this._EOperation, this._EPackage, this._EParameter, this._EReference, this._EStringToStringMapEntry, this._EStructuralFeature, this._ETypeParameter, this._ETypedElement);
        this._EAnnotation.extends = this._EModelElement;
        this._EAnnotation.havingFeatures(this._EAnnotation_source, this._EAnnotation_details, this._EAnnotation_eModelElement, this._EAnnotation_contents, this._EAnnotation_references);
        this._EAnnotation_source.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EAnnotation_details.ofType(this._EStringToStringMapEntry);
        this._EAnnotation_eModelElement.ofType(this._EModelElement);
        this._EAnnotation_contents.ofType(this._EObject);
        this._EAnnotation_references.ofType(this._EObject);
        this._EAttribute.extends = this._EStructuralFeature;
        this._EAttribute.havingFeatures(this._EAttribute_iD, this._EAttribute_eAttributeType);
        this._EAttribute_iD.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EAttribute_eAttributeType.ofType(this._EDataType);
        this._EClass.extends = this._EClassifier;
        this._EClass.havingFeatures(this._EClass_abstract, this._EClass_interface, this._EClass_eSuperTypes, this._EClass_eOperations, this._EClass_eAllAttributes, this._EClass_eAllReferences, this._EClass_eReferences, this._EClass_eAttributes, this._EClass_eAllContainments, this._EClass_eAllOperations, this._EClass_eAllStructuralFeatures, this._EClass_eAllSuperTypes, this._EClass_eIDAttribute, this._EClass_eStructuralFeatures, this._EClass_eGenericSuperTypes, this._EClass_eAllGenericSuperTypes);
        this._EClass_abstract.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EClass_interface.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EClass_eSuperTypes.ofType(this._EClass);
        this._EClass_eOperations.ofType(this._EOperation);
        this._EClass_eAllAttributes.ofType(this._EAttribute);
        this._EClass_eAllReferences.ofType(this._EReference);
        this._EClass_eReferences.ofType(this._EReference);
        this._EClass_eAttributes.ofType(this._EAttribute);
        this._EClass_eAllContainments.ofType(this._EReference);
        this._EClass_eAllOperations.ofType(this._EOperation);
        this._EClass_eAllStructuralFeatures.ofType(this._EStructuralFeature);
        this._EClass_eAllSuperTypes.ofType(this._EClass);
        this._EClass_eIDAttribute.ofType(this._EAttribute);
        this._EClass_eStructuralFeatures.ofType(this._EStructuralFeature);
        this._EClass_eGenericSuperTypes.ofType(this._EGenericType);
        this._EClass_eAllGenericSuperTypes.ofType(this._EGenericType);
        this._EClassifier.extends = this._ENamedElement;
        this._EClassifier.havingFeatures(this._EClassifier_instanceClassName, this._EClassifier_instanceClass, this._EClassifier_defaultValue, this._EClassifier_instanceTypeName, this._EClassifier_ePackage, this._EClassifier_eTypeParameters);
        this._EClassifier_instanceClassName.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EClassifier_instanceClass.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EClassifier_defaultValue.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EClassifier_instanceTypeName.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EClassifier_ePackage.ofType(this._EPackage);
        this._EClassifier_eTypeParameters.ofType(this._ETypeParameter);
        this._EDataType.extends = this._EClassifier;
        this._EDataType.havingFeatures(this._EDataType_serializable);
        this._EDataType_serializable.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EEnum.extends = this._EDataType;
        this._EEnum.havingFeatures(this._EEnum_eLiterals);
        this._EEnum_eLiterals.ofType(this._EEnumLiteral);
        this._EEnumLiteral.extends = this._ENamedElement;
        this._EEnumLiteral.havingFeatures(this._EEnumLiteral_value, this._EEnumLiteral_instance, this._EEnumLiteral_literal, this._EEnumLiteral_eEnum);
        this._EEnumLiteral_value.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Integer);
        this._EEnumLiteral_instance.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EEnumLiteral_literal.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EEnumLiteral_eEnum.ofType(this._EEnum);
        this._EFactory.extends = this._EModelElement;
        this._EFactory.havingFeatures(this._EFactory_ePackage);
        this._EFactory_ePackage.ofType(this._EPackage);
        this._EGenericType.havingFeatures(this._EGenericType_eUpperBound, this._EGenericType_eTypeArguments, this._EGenericType_eRawType, this._EGenericType_eLowerBound, this._EGenericType_eTypeParameter, this._EGenericType_eClassifier);
        this._EGenericType_eUpperBound.ofType(this._EGenericType);
        this._EGenericType_eTypeArguments.ofType(this._EGenericType);
        this._EGenericType_eRawType.ofType(this._EClassifier);
        this._EGenericType_eLowerBound.ofType(this._EGenericType);
        this._EGenericType_eTypeParameter.ofType(this._ETypeParameter);
        this._EGenericType_eClassifier.ofType(this._EClassifier);
        this._EModelElement.havingFeatures(this._EModelElement_eAnnotations);
        this._EModelElement_eAnnotations.ofType(this._EAnnotation);
        this._ENamedElement.extends = this._EModelElement;
        this._ENamedElement.havingFeatures(this._ENamedElement_name);
        this._ENamedElement_name.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EOperation.extends = this._ETypedElement;
        this._EOperation.havingFeatures(this._EOperation_eContainingClass, this._EOperation_eTypeParameters, this._EOperation_eParameters, this._EOperation_eExceptions, this._EOperation_eGenericExceptions);
        this._EOperation_eContainingClass.ofType(this._EClass);
        this._EOperation_eTypeParameters.ofType(this._ETypeParameter);
        this._EOperation_eParameters.ofType(this._EParameter);
        this._EOperation_eExceptions.ofType(this._EClassifier);
        this._EOperation_eGenericExceptions.ofType(this._EGenericType);
        this._EPackage.extends = this._ENamedElement;
        this._EPackage.havingFeatures(this._EPackage_nsURI, this._EPackage_nsPrefix, this._EPackage_eFactoryInstance, this._EPackage_eClassifiers, this._EPackage_eSubpackages, this._EPackage_eSuperPackage);
        this._EPackage_nsURI.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EPackage_nsPrefix.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EPackage_eFactoryInstance.ofType(this._EFactory);
        this._EPackage_eClassifiers.ofType(this._EClassifier);
        this._EPackage_eSubpackages.ofType(this._EPackage);
        this._EPackage_eSuperPackage.ofType(this._EPackage);
        this._EParameter.extends = this._ETypedElement;
        this._EParameter.havingFeatures(this._EParameter_eOperation);
        this._EParameter_eOperation.ofType(this._EOperation);
        this._EReference.extends = this._EStructuralFeature;
        this._EReference.havingFeatures(this._EReference_ecorecontainment, this._EReference_container, this._EReference_resolveProxies, this._EReference_eOpposite, this._EReference_eReferenceType, this._EReference_eKeys);
        this._EReference_ecorecontainment.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EReference_container.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EReference_resolveProxies.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EReference_eOpposite.ofType(this._EReference);
        this._EReference_eReferenceType.ofType(this._EClass);
        this._EReference_eKeys.ofType(this._EAttribute);
        this._EStringToStringMapEntry.havingFeatures(this._EStringToStringMapEntry_key, this._EStringToStringMapEntry_value);
        this._EStringToStringMapEntry_key.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EStringToStringMapEntry_value.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EStructuralFeature.extends = this._ETypedElement;
        this._EStructuralFeature.havingFeatures(this._EStructuralFeature_changeable, this._EStructuralFeature_volatile, this._EStructuralFeature_transient, this._EStructuralFeature_defaultValueLiteral, this._EStructuralFeature_defaultValue, this._EStructuralFeature_unsettable, this._EStructuralFeature_derived, this._EStructuralFeature_eContainingClass);
        this._EStructuralFeature_changeable.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EStructuralFeature_volatile.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EStructuralFeature_transient.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EStructuralFeature_defaultValueLiteral.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EStructuralFeature_defaultValue.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._EStructuralFeature_unsettable.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EStructuralFeature_derived.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._EStructuralFeature_eContainingClass.ofType(this._EClass);
        this._ETypeParameter.extends = this._ENamedElement;
        this._ETypeParameter.havingFeatures(this._ETypeParameter_eBounds);
        this._ETypeParameter_eBounds.ofType(this._EGenericType);
        this._ETypedElement.extends = this._ENamedElement;
        this._ETypedElement.havingFeatures(this._ETypedElement_ordered, this._ETypedElement_unique, this._ETypedElement_lowerBound, this._ETypedElement_upperBound, this._ETypedElement_many, this._ETypedElement_required, this._ETypedElement_eType, this._ETypedElement_eGenericType);
        this._ETypedElement_ordered.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._ETypedElement_unique.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._ETypedElement_lowerBound.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Integer);
        this._ETypedElement_upperBound.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Integer);
        this._ETypedElement_many.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._ETypedElement_required.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Boolean);
        this._ETypedElement_eType.ofType(this._EClassifier);
        this._ETypedElement_eGenericType.ofType(this._EGenericType);
        this._wiredUp = true;
    }

    factory(receiveDelta?: $lwClassCore.DeltaReceiver): $lwClassCore.NodeBaseFactory {
        return (classifier: $lwCore.Classifier, id: $lwJson.LionWebId) => {
            switch (classifier.key) {
                case this._EAnnotation.key: return EAnnotation.create(id, receiveDelta);
                case this._EAttribute.key: return EAttribute.create(id, receiveDelta);
                case this._EClass.key: return EClass.create(id, receiveDelta);
                case this._EDataType.key: return EDataType.create(id, receiveDelta);
                case this._EEnum.key: return EEnum.create(id, receiveDelta);
                case this._EEnumLiteral.key: return EEnumLiteral.create(id, receiveDelta);
                case this._EFactory.key: return EFactory.create(id, receiveDelta);
                case this._EGenericType.key: return EGenericType.create(id, receiveDelta);
                case this._EObject.key: return EObject.create(id, receiveDelta);
                case this._EOperation.key: return EOperation.create(id, receiveDelta);
                case this._EPackage.key: return EPackage.create(id, receiveDelta);
                case this._EParameter.key: return EParameter.create(id, receiveDelta);
                case this._EReference.key: return EReference.create(id, receiveDelta);
                case this._EStringToStringMapEntry.key: return EStringToStringMapEntry.create(id, receiveDelta);
                case this._ETypeParameter.key: return ETypeParameter.create(id, receiveDelta);
                default: {
                    const {language} = classifier;
                    throw new Error(`can't instantiate ${classifier.name} (key=${classifier.key}): classifier is not known in language ${language.name} (key=${language.key}, version=${language.version})`);
                }
            }
        }
    }

    enumLiteralFrom<EnumType>(enumerationLiteral: $lwCore.EnumerationLiteral): EnumType {
        const {enumeration} = enumerationLiteral;
        const {language} = enumeration;
        throw new Error(`enumeration with key ${enumeration.key} is not known in language ${language.name} (key=${language.key}, version=${language.version})`);
    }

    public static readonly INSTANCE = new ecoreBase();
}


export abstract class EModelElement extends $lwClassCore.NodeBase {

    private readonly _eAnnotations: $lwClassCore.RequiredMultiContainmentValueManager<EAnnotation>;
    get eAnnotations(): EAnnotation[] {
        return this._eAnnotations.get();
    }
    addEAnnotations(newValue: EAnnotation) {
        this._eAnnotations.add(newValue);
    }
    removeEAnnotations(valueToRemove: EAnnotation) {
        this._eAnnotations.remove(valueToRemove);
    }
    addEAnnotationsAtIndex(newValue: EAnnotation, index: number) {
        this._eAnnotations.insertAtIndex(newValue, index);
    }
    replaceEAnnotationsAtIndex(movedChild: EAnnotation, newIndex: number) {
        this._eAnnotations.replaceAtIndex(movedChild, newIndex);
    }
    moveEAnnotations(oldIndex: number, indexOffset: number) {
        this._eAnnotations.move(oldIndex, indexOffset);
    }
    moveAndReplaceEAnnotations(oldIndex: number, indexOffset: number) {
        this._eAnnotations.moveAndReplace(oldIndex, indexOffset);
    }

    protected constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._eAnnotations = new $lwClassCore.RequiredMultiContainmentValueManager<EAnnotation>(ecoreBase.INSTANCE.EModelElement_eAnnotations, this);
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === ecoreBase.INSTANCE.EModelElement_eAnnotations.key) {
            return this._eAnnotations;
        }
        return super.getContainmentValueManager(containment);
    }
}

export class EAnnotation extends EModelElement {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EAnnotation {
        return new EAnnotation(ecoreBase.INSTANCE.EAnnotation, id, receiveDelta, parentInfo);
    }

    private readonly _source: $lwClassCore.RequiredPropertyValueManager<string>;
    get source(): string {
        return this._source.get();
    }
    set source(newValue: string) {
        this._source.set(newValue);
    }

    private readonly _details: $lwClassCore.RequiredMultiContainmentValueManager<EStringToStringMapEntry>;
    get details(): EStringToStringMapEntry[] {
        return this._details.get();
    }
    addDetails(newValue: EStringToStringMapEntry) {
        this._details.add(newValue);
    }
    removeDetails(valueToRemove: EStringToStringMapEntry) {
        this._details.remove(valueToRemove);
    }
    addDetailsAtIndex(newValue: EStringToStringMapEntry, index: number) {
        this._details.insertAtIndex(newValue, index);
    }
    replaceDetailsAtIndex(movedChild: EStringToStringMapEntry, newIndex: number) {
        this._details.replaceAtIndex(movedChild, newIndex);
    }
    moveDetails(oldIndex: number, indexOffset: number) {
        this._details.move(oldIndex, indexOffset);
    }
    moveAndReplaceDetails(oldIndex: number, indexOffset: number) {
        this._details.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eModelElement: $lwClassCore.RequiredMultiContainmentValueManager<EModelElement>;
    get eModelElement(): EModelElement[] {
        return this._eModelElement.get();
    }
    addEModelElement(newValue: EModelElement) {
        this._eModelElement.add(newValue);
    }
    removeEModelElement(valueToRemove: EModelElement) {
        this._eModelElement.remove(valueToRemove);
    }
    addEModelElementAtIndex(newValue: EModelElement, index: number) {
        this._eModelElement.insertAtIndex(newValue, index);
    }
    replaceEModelElementAtIndex(movedChild: EModelElement, newIndex: number) {
        this._eModelElement.replaceAtIndex(movedChild, newIndex);
    }
    moveEModelElement(oldIndex: number, indexOffset: number) {
        this._eModelElement.move(oldIndex, indexOffset);
    }
    moveAndReplaceEModelElement(oldIndex: number, indexOffset: number) {
        this._eModelElement.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _contents: $lwClassCore.RequiredMultiContainmentValueManager<EObject>;
    get contents(): EObject[] {
        return this._contents.get();
    }
    addContents(newValue: EObject) {
        this._contents.add(newValue);
    }
    removeContents(valueToRemove: EObject) {
        this._contents.remove(valueToRemove);
    }
    addContentsAtIndex(newValue: EObject, index: number) {
        this._contents.insertAtIndex(newValue, index);
    }
    replaceContentsAtIndex(movedChild: EObject, newIndex: number) {
        this._contents.replaceAtIndex(movedChild, newIndex);
    }
    moveContents(oldIndex: number, indexOffset: number) {
        this._contents.move(oldIndex, indexOffset);
    }
    moveAndReplaceContents(oldIndex: number, indexOffset: number) {
        this._contents.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _references: $lwClassCore.RequiredMultiContainmentValueManager<EObject>;
    get references(): EObject[] {
        return this._references.get();
    }
    addReferences(newValue: EObject) {
        this._references.add(newValue);
    }
    removeReferences(valueToRemove: EObject) {
        this._references.remove(valueToRemove);
    }
    addReferencesAtIndex(newValue: EObject, index: number) {
        this._references.insertAtIndex(newValue, index);
    }
    replaceReferencesAtIndex(movedChild: EObject, newIndex: number) {
        this._references.replaceAtIndex(movedChild, newIndex);
    }
    moveReferences(oldIndex: number, indexOffset: number) {
        this._references.move(oldIndex, indexOffset);
    }
    moveAndReplaceReferences(oldIndex: number, indexOffset: number) {
        this._references.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._source = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EAnnotation_source, this);
        this._details = new $lwClassCore.RequiredMultiContainmentValueManager<EStringToStringMapEntry>(ecoreBase.INSTANCE.EAnnotation_details, this);
        this._eModelElement = new $lwClassCore.RequiredMultiContainmentValueManager<EModelElement>(ecoreBase.INSTANCE.EAnnotation_eModelElement, this);
        this._contents = new $lwClassCore.RequiredMultiContainmentValueManager<EObject>(ecoreBase.INSTANCE.EAnnotation_contents, this);
        this._references = new $lwClassCore.RequiredMultiContainmentValueManager<EObject>(ecoreBase.INSTANCE.EAnnotation_references, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        if (property.key === ecoreBase.INSTANCE.EAnnotation_source.key) {
            return this._source;
        }
        return super.getPropertyValueManager(property);
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        switch (containment.key) {
            case ecoreBase.INSTANCE.EAnnotation_details.key: return this._details;
            case ecoreBase.INSTANCE.EAnnotation_eModelElement.key: return this._eModelElement;
            case ecoreBase.INSTANCE.EAnnotation_contents.key: return this._contents;
            case ecoreBase.INSTANCE.EAnnotation_references.key: return this._references;
            default: return super.getContainmentValueManager(containment);
        }
    }
}

export abstract class ENamedElement extends EModelElement {

    private readonly _name: $lwClassCore.RequiredPropertyValueManager<string>;
    get name(): string {
        return this._name.get();
    }
    set name(newValue: string) {
        this._name.set(newValue);
    }

    protected constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._name = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.ENamedElement_name, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        if (property.key === ecoreBase.INSTANCE.ENamedElement_name.key) {
            return this._name;
        }
        return super.getPropertyValueManager(property);
    }
}

export abstract class ETypedElement extends ENamedElement {

    private readonly _ordered: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get ordered(): boolean {
        return this._ordered.get();
    }
    set ordered(newValue: boolean) {
        this._ordered.set(newValue);
    }

    private readonly _unique: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get unique(): boolean {
        return this._unique.get();
    }
    set unique(newValue: boolean) {
        this._unique.set(newValue);
    }

    private readonly _lowerBound: $lwClassCore.RequiredPropertyValueManager<number>;
    get lowerBound(): number {
        return this._lowerBound.get();
    }
    set lowerBound(newValue: number) {
        this._lowerBound.set(newValue);
    }

    private readonly _upperBound: $lwClassCore.RequiredPropertyValueManager<number>;
    get upperBound(): number {
        return this._upperBound.get();
    }
    set upperBound(newValue: number) {
        this._upperBound.set(newValue);
    }

    private readonly _many: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get many(): boolean {
        return this._many.get();
    }
    set many(newValue: boolean) {
        this._many.set(newValue);
    }

    private readonly _required: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get required(): boolean {
        return this._required.get();
    }
    set required(newValue: boolean) {
        this._required.set(newValue);
    }

    private readonly _eType: $lwClassCore.RequiredMultiContainmentValueManager<EClassifier>;
    get eType(): EClassifier[] {
        return this._eType.get();
    }
    addEType(newValue: EClassifier) {
        this._eType.add(newValue);
    }
    removeEType(valueToRemove: EClassifier) {
        this._eType.remove(valueToRemove);
    }
    addETypeAtIndex(newValue: EClassifier, index: number) {
        this._eType.insertAtIndex(newValue, index);
    }
    replaceETypeAtIndex(movedChild: EClassifier, newIndex: number) {
        this._eType.replaceAtIndex(movedChild, newIndex);
    }
    moveEType(oldIndex: number, indexOffset: number) {
        this._eType.move(oldIndex, indexOffset);
    }
    moveAndReplaceEType(oldIndex: number, indexOffset: number) {
        this._eType.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eGenericType: $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>;
    get eGenericType(): EGenericType[] {
        return this._eGenericType.get();
    }
    addEGenericType(newValue: EGenericType) {
        this._eGenericType.add(newValue);
    }
    removeEGenericType(valueToRemove: EGenericType) {
        this._eGenericType.remove(valueToRemove);
    }
    addEGenericTypeAtIndex(newValue: EGenericType, index: number) {
        this._eGenericType.insertAtIndex(newValue, index);
    }
    replaceEGenericTypeAtIndex(movedChild: EGenericType, newIndex: number) {
        this._eGenericType.replaceAtIndex(movedChild, newIndex);
    }
    moveEGenericType(oldIndex: number, indexOffset: number) {
        this._eGenericType.move(oldIndex, indexOffset);
    }
    moveAndReplaceEGenericType(oldIndex: number, indexOffset: number) {
        this._eGenericType.moveAndReplace(oldIndex, indexOffset);
    }

    protected constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._ordered = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.ETypedElement_ordered, this);
        this._unique = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.ETypedElement_unique, this);
        this._lowerBound = new $lwClassCore.RequiredPropertyValueManager<number>(ecoreBase.INSTANCE.ETypedElement_lowerBound, this);
        this._upperBound = new $lwClassCore.RequiredPropertyValueManager<number>(ecoreBase.INSTANCE.ETypedElement_upperBound, this);
        this._many = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.ETypedElement_many, this);
        this._required = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.ETypedElement_required, this);
        this._eType = new $lwClassCore.RequiredMultiContainmentValueManager<EClassifier>(ecoreBase.INSTANCE.ETypedElement_eType, this);
        this._eGenericType = new $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>(ecoreBase.INSTANCE.ETypedElement_eGenericType, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case ecoreBase.INSTANCE.ETypedElement_ordered.key: return this._ordered;
            case ecoreBase.INSTANCE.ETypedElement_unique.key: return this._unique;
            case ecoreBase.INSTANCE.ETypedElement_lowerBound.key: return this._lowerBound;
            case ecoreBase.INSTANCE.ETypedElement_upperBound.key: return this._upperBound;
            case ecoreBase.INSTANCE.ETypedElement_many.key: return this._many;
            case ecoreBase.INSTANCE.ETypedElement_required.key: return this._required;
            default: return super.getPropertyValueManager(property);
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        switch (containment.key) {
            case ecoreBase.INSTANCE.ETypedElement_eType.key: return this._eType;
            case ecoreBase.INSTANCE.ETypedElement_eGenericType.key: return this._eGenericType;
            default: return super.getContainmentValueManager(containment);
        }
    }
}

export abstract class EStructuralFeature extends ETypedElement {

    private readonly _changeable: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get changeable(): boolean {
        return this._changeable.get();
    }
    set changeable(newValue: boolean) {
        this._changeable.set(newValue);
    }

    private readonly _volatile: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get volatile(): boolean {
        return this._volatile.get();
    }
    set volatile(newValue: boolean) {
        this._volatile.set(newValue);
    }

    private readonly _transient: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get transient(): boolean {
        return this._transient.get();
    }
    set transient(newValue: boolean) {
        this._transient.set(newValue);
    }

    private readonly _defaultValueLiteral: $lwClassCore.RequiredPropertyValueManager<string>;
    get defaultValueLiteral(): string {
        return this._defaultValueLiteral.get();
    }
    set defaultValueLiteral(newValue: string) {
        this._defaultValueLiteral.set(newValue);
    }

    private readonly _defaultValue: $lwClassCore.RequiredPropertyValueManager<string>;
    get defaultValue(): string {
        return this._defaultValue.get();
    }
    set defaultValue(newValue: string) {
        this._defaultValue.set(newValue);
    }

    private readonly _unsettable: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get unsettable(): boolean {
        return this._unsettable.get();
    }
    set unsettable(newValue: boolean) {
        this._unsettable.set(newValue);
    }

    private readonly _derived: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get derived(): boolean {
        return this._derived.get();
    }
    set derived(newValue: boolean) {
        this._derived.set(newValue);
    }

    private readonly _eContainingClass: $lwClassCore.RequiredMultiContainmentValueManager<EClass>;
    get eContainingClass(): EClass[] {
        return this._eContainingClass.get();
    }
    addEContainingClass(newValue: EClass) {
        this._eContainingClass.add(newValue);
    }
    removeEContainingClass(valueToRemove: EClass) {
        this._eContainingClass.remove(valueToRemove);
    }
    addEContainingClassAtIndex(newValue: EClass, index: number) {
        this._eContainingClass.insertAtIndex(newValue, index);
    }
    replaceEContainingClassAtIndex(movedChild: EClass, newIndex: number) {
        this._eContainingClass.replaceAtIndex(movedChild, newIndex);
    }
    moveEContainingClass(oldIndex: number, indexOffset: number) {
        this._eContainingClass.move(oldIndex, indexOffset);
    }
    moveAndReplaceEContainingClass(oldIndex: number, indexOffset: number) {
        this._eContainingClass.moveAndReplace(oldIndex, indexOffset);
    }

    protected constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._changeable = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EStructuralFeature_changeable, this);
        this._volatile = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EStructuralFeature_volatile, this);
        this._transient = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EStructuralFeature_transient, this);
        this._defaultValueLiteral = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EStructuralFeature_defaultValueLiteral, this);
        this._defaultValue = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EStructuralFeature_defaultValue, this);
        this._unsettable = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EStructuralFeature_unsettable, this);
        this._derived = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EStructuralFeature_derived, this);
        this._eContainingClass = new $lwClassCore.RequiredMultiContainmentValueManager<EClass>(ecoreBase.INSTANCE.EStructuralFeature_eContainingClass, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case ecoreBase.INSTANCE.EStructuralFeature_changeable.key: return this._changeable;
            case ecoreBase.INSTANCE.EStructuralFeature_volatile.key: return this._volatile;
            case ecoreBase.INSTANCE.EStructuralFeature_transient.key: return this._transient;
            case ecoreBase.INSTANCE.EStructuralFeature_defaultValueLiteral.key: return this._defaultValueLiteral;
            case ecoreBase.INSTANCE.EStructuralFeature_defaultValue.key: return this._defaultValue;
            case ecoreBase.INSTANCE.EStructuralFeature_unsettable.key: return this._unsettable;
            case ecoreBase.INSTANCE.EStructuralFeature_derived.key: return this._derived;
            default: return super.getPropertyValueManager(property);
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === ecoreBase.INSTANCE.EStructuralFeature_eContainingClass.key) {
            return this._eContainingClass;
        }
        return super.getContainmentValueManager(containment);
    }
}

export class EAttribute extends EStructuralFeature {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EAttribute {
        return new EAttribute(ecoreBase.INSTANCE.EAttribute, id, receiveDelta, parentInfo);
    }

    private readonly _iD: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get iD(): boolean {
        return this._iD.get();
    }
    set iD(newValue: boolean) {
        this._iD.set(newValue);
    }

    private readonly _eAttributeType: $lwClassCore.RequiredMultiContainmentValueManager<EDataType>;
    get eAttributeType(): EDataType[] {
        return this._eAttributeType.get();
    }
    addEAttributeType(newValue: EDataType) {
        this._eAttributeType.add(newValue);
    }
    removeEAttributeType(valueToRemove: EDataType) {
        this._eAttributeType.remove(valueToRemove);
    }
    addEAttributeTypeAtIndex(newValue: EDataType, index: number) {
        this._eAttributeType.insertAtIndex(newValue, index);
    }
    replaceEAttributeTypeAtIndex(movedChild: EDataType, newIndex: number) {
        this._eAttributeType.replaceAtIndex(movedChild, newIndex);
    }
    moveEAttributeType(oldIndex: number, indexOffset: number) {
        this._eAttributeType.move(oldIndex, indexOffset);
    }
    moveAndReplaceEAttributeType(oldIndex: number, indexOffset: number) {
        this._eAttributeType.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._iD = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EAttribute_iD, this);
        this._eAttributeType = new $lwClassCore.RequiredMultiContainmentValueManager<EDataType>(ecoreBase.INSTANCE.EAttribute_eAttributeType, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        if (property.key === ecoreBase.INSTANCE.EAttribute_iD.key) {
            return this._iD;
        }
        return super.getPropertyValueManager(property);
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === ecoreBase.INSTANCE.EAttribute_eAttributeType.key) {
            return this._eAttributeType;
        }
        return super.getContainmentValueManager(containment);
    }
}

export abstract class EClassifier extends ENamedElement {

    private readonly _instanceClassName: $lwClassCore.RequiredPropertyValueManager<string>;
    get instanceClassName(): string {
        return this._instanceClassName.get();
    }
    set instanceClassName(newValue: string) {
        this._instanceClassName.set(newValue);
    }

    private readonly _instanceClass: $lwClassCore.RequiredPropertyValueManager<string>;
    get instanceClass(): string {
        return this._instanceClass.get();
    }
    set instanceClass(newValue: string) {
        this._instanceClass.set(newValue);
    }

    private readonly _defaultValue: $lwClassCore.RequiredPropertyValueManager<string>;
    get defaultValue(): string {
        return this._defaultValue.get();
    }
    set defaultValue(newValue: string) {
        this._defaultValue.set(newValue);
    }

    private readonly _instanceTypeName: $lwClassCore.RequiredPropertyValueManager<string>;
    get instanceTypeName(): string {
        return this._instanceTypeName.get();
    }
    set instanceTypeName(newValue: string) {
        this._instanceTypeName.set(newValue);
    }

    private readonly _ePackage: $lwClassCore.RequiredMultiContainmentValueManager<EPackage>;
    get ePackage(): EPackage[] {
        return this._ePackage.get();
    }
    addEPackage(newValue: EPackage) {
        this._ePackage.add(newValue);
    }
    removeEPackage(valueToRemove: EPackage) {
        this._ePackage.remove(valueToRemove);
    }
    addEPackageAtIndex(newValue: EPackage, index: number) {
        this._ePackage.insertAtIndex(newValue, index);
    }
    replaceEPackageAtIndex(movedChild: EPackage, newIndex: number) {
        this._ePackage.replaceAtIndex(movedChild, newIndex);
    }
    moveEPackage(oldIndex: number, indexOffset: number) {
        this._ePackage.move(oldIndex, indexOffset);
    }
    moveAndReplaceEPackage(oldIndex: number, indexOffset: number) {
        this._ePackage.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eTypeParameters: $lwClassCore.RequiredMultiContainmentValueManager<ETypeParameter>;
    get eTypeParameters(): ETypeParameter[] {
        return this._eTypeParameters.get();
    }
    addETypeParameters(newValue: ETypeParameter) {
        this._eTypeParameters.add(newValue);
    }
    removeETypeParameters(valueToRemove: ETypeParameter) {
        this._eTypeParameters.remove(valueToRemove);
    }
    addETypeParametersAtIndex(newValue: ETypeParameter, index: number) {
        this._eTypeParameters.insertAtIndex(newValue, index);
    }
    replaceETypeParametersAtIndex(movedChild: ETypeParameter, newIndex: number) {
        this._eTypeParameters.replaceAtIndex(movedChild, newIndex);
    }
    moveETypeParameters(oldIndex: number, indexOffset: number) {
        this._eTypeParameters.move(oldIndex, indexOffset);
    }
    moveAndReplaceETypeParameters(oldIndex: number, indexOffset: number) {
        this._eTypeParameters.moveAndReplace(oldIndex, indexOffset);
    }

    protected constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._instanceClassName = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EClassifier_instanceClassName, this);
        this._instanceClass = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EClassifier_instanceClass, this);
        this._defaultValue = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EClassifier_defaultValue, this);
        this._instanceTypeName = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EClassifier_instanceTypeName, this);
        this._ePackage = new $lwClassCore.RequiredMultiContainmentValueManager<EPackage>(ecoreBase.INSTANCE.EClassifier_ePackage, this);
        this._eTypeParameters = new $lwClassCore.RequiredMultiContainmentValueManager<ETypeParameter>(ecoreBase.INSTANCE.EClassifier_eTypeParameters, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case ecoreBase.INSTANCE.EClassifier_instanceClassName.key: return this._instanceClassName;
            case ecoreBase.INSTANCE.EClassifier_instanceClass.key: return this._instanceClass;
            case ecoreBase.INSTANCE.EClassifier_defaultValue.key: return this._defaultValue;
            case ecoreBase.INSTANCE.EClassifier_instanceTypeName.key: return this._instanceTypeName;
            default: return super.getPropertyValueManager(property);
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        switch (containment.key) {
            case ecoreBase.INSTANCE.EClassifier_ePackage.key: return this._ePackage;
            case ecoreBase.INSTANCE.EClassifier_eTypeParameters.key: return this._eTypeParameters;
            default: return super.getContainmentValueManager(containment);
        }
    }
}

export class EClass extends EClassifier {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EClass {
        return new EClass(ecoreBase.INSTANCE.EClass, id, receiveDelta, parentInfo);
    }

    private readonly _abstract: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get abstract(): boolean {
        return this._abstract.get();
    }
    set abstract(newValue: boolean) {
        this._abstract.set(newValue);
    }

    private readonly _interface: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get interface(): boolean {
        return this._interface.get();
    }
    set interface(newValue: boolean) {
        this._interface.set(newValue);
    }

    private readonly _eSuperTypes: $lwClassCore.RequiredMultiContainmentValueManager<EClass>;
    get eSuperTypes(): EClass[] {
        return this._eSuperTypes.get();
    }
    addESuperTypes(newValue: EClass) {
        this._eSuperTypes.add(newValue);
    }
    removeESuperTypes(valueToRemove: EClass) {
        this._eSuperTypes.remove(valueToRemove);
    }
    addESuperTypesAtIndex(newValue: EClass, index: number) {
        this._eSuperTypes.insertAtIndex(newValue, index);
    }
    replaceESuperTypesAtIndex(movedChild: EClass, newIndex: number) {
        this._eSuperTypes.replaceAtIndex(movedChild, newIndex);
    }
    moveESuperTypes(oldIndex: number, indexOffset: number) {
        this._eSuperTypes.move(oldIndex, indexOffset);
    }
    moveAndReplaceESuperTypes(oldIndex: number, indexOffset: number) {
        this._eSuperTypes.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eOperations: $lwClassCore.RequiredMultiContainmentValueManager<EOperation>;
    get eOperations(): EOperation[] {
        return this._eOperations.get();
    }
    addEOperations(newValue: EOperation) {
        this._eOperations.add(newValue);
    }
    removeEOperations(valueToRemove: EOperation) {
        this._eOperations.remove(valueToRemove);
    }
    addEOperationsAtIndex(newValue: EOperation, index: number) {
        this._eOperations.insertAtIndex(newValue, index);
    }
    replaceEOperationsAtIndex(movedChild: EOperation, newIndex: number) {
        this._eOperations.replaceAtIndex(movedChild, newIndex);
    }
    moveEOperations(oldIndex: number, indexOffset: number) {
        this._eOperations.move(oldIndex, indexOffset);
    }
    moveAndReplaceEOperations(oldIndex: number, indexOffset: number) {
        this._eOperations.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eAllAttributes: $lwClassCore.RequiredMultiContainmentValueManager<EAttribute>;
    get eAllAttributes(): EAttribute[] {
        return this._eAllAttributes.get();
    }
    addEAllAttributes(newValue: EAttribute) {
        this._eAllAttributes.add(newValue);
    }
    removeEAllAttributes(valueToRemove: EAttribute) {
        this._eAllAttributes.remove(valueToRemove);
    }
    addEAllAttributesAtIndex(newValue: EAttribute, index: number) {
        this._eAllAttributes.insertAtIndex(newValue, index);
    }
    replaceEAllAttributesAtIndex(movedChild: EAttribute, newIndex: number) {
        this._eAllAttributes.replaceAtIndex(movedChild, newIndex);
    }
    moveEAllAttributes(oldIndex: number, indexOffset: number) {
        this._eAllAttributes.move(oldIndex, indexOffset);
    }
    moveAndReplaceEAllAttributes(oldIndex: number, indexOffset: number) {
        this._eAllAttributes.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eAllReferences: $lwClassCore.RequiredMultiContainmentValueManager<EReference>;
    get eAllReferences(): EReference[] {
        return this._eAllReferences.get();
    }
    addEAllReferences(newValue: EReference) {
        this._eAllReferences.add(newValue);
    }
    removeEAllReferences(valueToRemove: EReference) {
        this._eAllReferences.remove(valueToRemove);
    }
    addEAllReferencesAtIndex(newValue: EReference, index: number) {
        this._eAllReferences.insertAtIndex(newValue, index);
    }
    replaceEAllReferencesAtIndex(movedChild: EReference, newIndex: number) {
        this._eAllReferences.replaceAtIndex(movedChild, newIndex);
    }
    moveEAllReferences(oldIndex: number, indexOffset: number) {
        this._eAllReferences.move(oldIndex, indexOffset);
    }
    moveAndReplaceEAllReferences(oldIndex: number, indexOffset: number) {
        this._eAllReferences.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eReferences: $lwClassCore.RequiredMultiContainmentValueManager<EReference>;
    get eReferences(): EReference[] {
        return this._eReferences.get();
    }
    addEReferences(newValue: EReference) {
        this._eReferences.add(newValue);
    }
    removeEReferences(valueToRemove: EReference) {
        this._eReferences.remove(valueToRemove);
    }
    addEReferencesAtIndex(newValue: EReference, index: number) {
        this._eReferences.insertAtIndex(newValue, index);
    }
    replaceEReferencesAtIndex(movedChild: EReference, newIndex: number) {
        this._eReferences.replaceAtIndex(movedChild, newIndex);
    }
    moveEReferences(oldIndex: number, indexOffset: number) {
        this._eReferences.move(oldIndex, indexOffset);
    }
    moveAndReplaceEReferences(oldIndex: number, indexOffset: number) {
        this._eReferences.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eAttributes: $lwClassCore.RequiredMultiContainmentValueManager<EAttribute>;
    get eAttributes(): EAttribute[] {
        return this._eAttributes.get();
    }
    addEAttributes(newValue: EAttribute) {
        this._eAttributes.add(newValue);
    }
    removeEAttributes(valueToRemove: EAttribute) {
        this._eAttributes.remove(valueToRemove);
    }
    addEAttributesAtIndex(newValue: EAttribute, index: number) {
        this._eAttributes.insertAtIndex(newValue, index);
    }
    replaceEAttributesAtIndex(movedChild: EAttribute, newIndex: number) {
        this._eAttributes.replaceAtIndex(movedChild, newIndex);
    }
    moveEAttributes(oldIndex: number, indexOffset: number) {
        this._eAttributes.move(oldIndex, indexOffset);
    }
    moveAndReplaceEAttributes(oldIndex: number, indexOffset: number) {
        this._eAttributes.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eAllContainments: $lwClassCore.RequiredMultiContainmentValueManager<EReference>;
    get eAllContainments(): EReference[] {
        return this._eAllContainments.get();
    }
    addEAllContainments(newValue: EReference) {
        this._eAllContainments.add(newValue);
    }
    removeEAllContainments(valueToRemove: EReference) {
        this._eAllContainments.remove(valueToRemove);
    }
    addEAllContainmentsAtIndex(newValue: EReference, index: number) {
        this._eAllContainments.insertAtIndex(newValue, index);
    }
    replaceEAllContainmentsAtIndex(movedChild: EReference, newIndex: number) {
        this._eAllContainments.replaceAtIndex(movedChild, newIndex);
    }
    moveEAllContainments(oldIndex: number, indexOffset: number) {
        this._eAllContainments.move(oldIndex, indexOffset);
    }
    moveAndReplaceEAllContainments(oldIndex: number, indexOffset: number) {
        this._eAllContainments.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eAllOperations: $lwClassCore.RequiredMultiContainmentValueManager<EOperation>;
    get eAllOperations(): EOperation[] {
        return this._eAllOperations.get();
    }
    addEAllOperations(newValue: EOperation) {
        this._eAllOperations.add(newValue);
    }
    removeEAllOperations(valueToRemove: EOperation) {
        this._eAllOperations.remove(valueToRemove);
    }
    addEAllOperationsAtIndex(newValue: EOperation, index: number) {
        this._eAllOperations.insertAtIndex(newValue, index);
    }
    replaceEAllOperationsAtIndex(movedChild: EOperation, newIndex: number) {
        this._eAllOperations.replaceAtIndex(movedChild, newIndex);
    }
    moveEAllOperations(oldIndex: number, indexOffset: number) {
        this._eAllOperations.move(oldIndex, indexOffset);
    }
    moveAndReplaceEAllOperations(oldIndex: number, indexOffset: number) {
        this._eAllOperations.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eAllStructuralFeatures: $lwClassCore.RequiredMultiContainmentValueManager<EStructuralFeature>;
    get eAllStructuralFeatures(): EStructuralFeature[] {
        return this._eAllStructuralFeatures.get();
    }
    addEAllStructuralFeatures(newValue: EStructuralFeature) {
        this._eAllStructuralFeatures.add(newValue);
    }
    removeEAllStructuralFeatures(valueToRemove: EStructuralFeature) {
        this._eAllStructuralFeatures.remove(valueToRemove);
    }
    addEAllStructuralFeaturesAtIndex(newValue: EStructuralFeature, index: number) {
        this._eAllStructuralFeatures.insertAtIndex(newValue, index);
    }
    replaceEAllStructuralFeaturesAtIndex(movedChild: EStructuralFeature, newIndex: number) {
        this._eAllStructuralFeatures.replaceAtIndex(movedChild, newIndex);
    }
    moveEAllStructuralFeatures(oldIndex: number, indexOffset: number) {
        this._eAllStructuralFeatures.move(oldIndex, indexOffset);
    }
    moveAndReplaceEAllStructuralFeatures(oldIndex: number, indexOffset: number) {
        this._eAllStructuralFeatures.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eAllSuperTypes: $lwClassCore.RequiredMultiContainmentValueManager<EClass>;
    get eAllSuperTypes(): EClass[] {
        return this._eAllSuperTypes.get();
    }
    addEAllSuperTypes(newValue: EClass) {
        this._eAllSuperTypes.add(newValue);
    }
    removeEAllSuperTypes(valueToRemove: EClass) {
        this._eAllSuperTypes.remove(valueToRemove);
    }
    addEAllSuperTypesAtIndex(newValue: EClass, index: number) {
        this._eAllSuperTypes.insertAtIndex(newValue, index);
    }
    replaceEAllSuperTypesAtIndex(movedChild: EClass, newIndex: number) {
        this._eAllSuperTypes.replaceAtIndex(movedChild, newIndex);
    }
    moveEAllSuperTypes(oldIndex: number, indexOffset: number) {
        this._eAllSuperTypes.move(oldIndex, indexOffset);
    }
    moveAndReplaceEAllSuperTypes(oldIndex: number, indexOffset: number) {
        this._eAllSuperTypes.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eIDAttribute: $lwClassCore.RequiredMultiContainmentValueManager<EAttribute>;
    get eIDAttribute(): EAttribute[] {
        return this._eIDAttribute.get();
    }
    addEIDAttribute(newValue: EAttribute) {
        this._eIDAttribute.add(newValue);
    }
    removeEIDAttribute(valueToRemove: EAttribute) {
        this._eIDAttribute.remove(valueToRemove);
    }
    addEIDAttributeAtIndex(newValue: EAttribute, index: number) {
        this._eIDAttribute.insertAtIndex(newValue, index);
    }
    replaceEIDAttributeAtIndex(movedChild: EAttribute, newIndex: number) {
        this._eIDAttribute.replaceAtIndex(movedChild, newIndex);
    }
    moveEIDAttribute(oldIndex: number, indexOffset: number) {
        this._eIDAttribute.move(oldIndex, indexOffset);
    }
    moveAndReplaceEIDAttribute(oldIndex: number, indexOffset: number) {
        this._eIDAttribute.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eStructuralFeatures: $lwClassCore.RequiredMultiContainmentValueManager<EStructuralFeature>;
    get eStructuralFeatures(): EStructuralFeature[] {
        return this._eStructuralFeatures.get();
    }
    addEStructuralFeatures(newValue: EStructuralFeature) {
        this._eStructuralFeatures.add(newValue);
    }
    removeEStructuralFeatures(valueToRemove: EStructuralFeature) {
        this._eStructuralFeatures.remove(valueToRemove);
    }
    addEStructuralFeaturesAtIndex(newValue: EStructuralFeature, index: number) {
        this._eStructuralFeatures.insertAtIndex(newValue, index);
    }
    replaceEStructuralFeaturesAtIndex(movedChild: EStructuralFeature, newIndex: number) {
        this._eStructuralFeatures.replaceAtIndex(movedChild, newIndex);
    }
    moveEStructuralFeatures(oldIndex: number, indexOffset: number) {
        this._eStructuralFeatures.move(oldIndex, indexOffset);
    }
    moveAndReplaceEStructuralFeatures(oldIndex: number, indexOffset: number) {
        this._eStructuralFeatures.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eGenericSuperTypes: $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>;
    get eGenericSuperTypes(): EGenericType[] {
        return this._eGenericSuperTypes.get();
    }
    addEGenericSuperTypes(newValue: EGenericType) {
        this._eGenericSuperTypes.add(newValue);
    }
    removeEGenericSuperTypes(valueToRemove: EGenericType) {
        this._eGenericSuperTypes.remove(valueToRemove);
    }
    addEGenericSuperTypesAtIndex(newValue: EGenericType, index: number) {
        this._eGenericSuperTypes.insertAtIndex(newValue, index);
    }
    replaceEGenericSuperTypesAtIndex(movedChild: EGenericType, newIndex: number) {
        this._eGenericSuperTypes.replaceAtIndex(movedChild, newIndex);
    }
    moveEGenericSuperTypes(oldIndex: number, indexOffset: number) {
        this._eGenericSuperTypes.move(oldIndex, indexOffset);
    }
    moveAndReplaceEGenericSuperTypes(oldIndex: number, indexOffset: number) {
        this._eGenericSuperTypes.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eAllGenericSuperTypes: $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>;
    get eAllGenericSuperTypes(): EGenericType[] {
        return this._eAllGenericSuperTypes.get();
    }
    addEAllGenericSuperTypes(newValue: EGenericType) {
        this._eAllGenericSuperTypes.add(newValue);
    }
    removeEAllGenericSuperTypes(valueToRemove: EGenericType) {
        this._eAllGenericSuperTypes.remove(valueToRemove);
    }
    addEAllGenericSuperTypesAtIndex(newValue: EGenericType, index: number) {
        this._eAllGenericSuperTypes.insertAtIndex(newValue, index);
    }
    replaceEAllGenericSuperTypesAtIndex(movedChild: EGenericType, newIndex: number) {
        this._eAllGenericSuperTypes.replaceAtIndex(movedChild, newIndex);
    }
    moveEAllGenericSuperTypes(oldIndex: number, indexOffset: number) {
        this._eAllGenericSuperTypes.move(oldIndex, indexOffset);
    }
    moveAndReplaceEAllGenericSuperTypes(oldIndex: number, indexOffset: number) {
        this._eAllGenericSuperTypes.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._abstract = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EClass_abstract, this);
        this._interface = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EClass_interface, this);
        this._eSuperTypes = new $lwClassCore.RequiredMultiContainmentValueManager<EClass>(ecoreBase.INSTANCE.EClass_eSuperTypes, this);
        this._eOperations = new $lwClassCore.RequiredMultiContainmentValueManager<EOperation>(ecoreBase.INSTANCE.EClass_eOperations, this);
        this._eAllAttributes = new $lwClassCore.RequiredMultiContainmentValueManager<EAttribute>(ecoreBase.INSTANCE.EClass_eAllAttributes, this);
        this._eAllReferences = new $lwClassCore.RequiredMultiContainmentValueManager<EReference>(ecoreBase.INSTANCE.EClass_eAllReferences, this);
        this._eReferences = new $lwClassCore.RequiredMultiContainmentValueManager<EReference>(ecoreBase.INSTANCE.EClass_eReferences, this);
        this._eAttributes = new $lwClassCore.RequiredMultiContainmentValueManager<EAttribute>(ecoreBase.INSTANCE.EClass_eAttributes, this);
        this._eAllContainments = new $lwClassCore.RequiredMultiContainmentValueManager<EReference>(ecoreBase.INSTANCE.EClass_eAllContainments, this);
        this._eAllOperations = new $lwClassCore.RequiredMultiContainmentValueManager<EOperation>(ecoreBase.INSTANCE.EClass_eAllOperations, this);
        this._eAllStructuralFeatures = new $lwClassCore.RequiredMultiContainmentValueManager<EStructuralFeature>(ecoreBase.INSTANCE.EClass_eAllStructuralFeatures, this);
        this._eAllSuperTypes = new $lwClassCore.RequiredMultiContainmentValueManager<EClass>(ecoreBase.INSTANCE.EClass_eAllSuperTypes, this);
        this._eIDAttribute = new $lwClassCore.RequiredMultiContainmentValueManager<EAttribute>(ecoreBase.INSTANCE.EClass_eIDAttribute, this);
        this._eStructuralFeatures = new $lwClassCore.RequiredMultiContainmentValueManager<EStructuralFeature>(ecoreBase.INSTANCE.EClass_eStructuralFeatures, this);
        this._eGenericSuperTypes = new $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>(ecoreBase.INSTANCE.EClass_eGenericSuperTypes, this);
        this._eAllGenericSuperTypes = new $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>(ecoreBase.INSTANCE.EClass_eAllGenericSuperTypes, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case ecoreBase.INSTANCE.EClass_abstract.key: return this._abstract;
            case ecoreBase.INSTANCE.EClass_interface.key: return this._interface;
            default: return super.getPropertyValueManager(property);
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        switch (containment.key) {
            case ecoreBase.INSTANCE.EClass_eSuperTypes.key: return this._eSuperTypes;
            case ecoreBase.INSTANCE.EClass_eOperations.key: return this._eOperations;
            case ecoreBase.INSTANCE.EClass_eAllAttributes.key: return this._eAllAttributes;
            case ecoreBase.INSTANCE.EClass_eAllReferences.key: return this._eAllReferences;
            case ecoreBase.INSTANCE.EClass_eReferences.key: return this._eReferences;
            case ecoreBase.INSTANCE.EClass_eAttributes.key: return this._eAttributes;
            case ecoreBase.INSTANCE.EClass_eAllContainments.key: return this._eAllContainments;
            case ecoreBase.INSTANCE.EClass_eAllOperations.key: return this._eAllOperations;
            case ecoreBase.INSTANCE.EClass_eAllStructuralFeatures.key: return this._eAllStructuralFeatures;
            case ecoreBase.INSTANCE.EClass_eAllSuperTypes.key: return this._eAllSuperTypes;
            case ecoreBase.INSTANCE.EClass_eIDAttribute.key: return this._eIDAttribute;
            case ecoreBase.INSTANCE.EClass_eStructuralFeatures.key: return this._eStructuralFeatures;
            case ecoreBase.INSTANCE.EClass_eGenericSuperTypes.key: return this._eGenericSuperTypes;
            case ecoreBase.INSTANCE.EClass_eAllGenericSuperTypes.key: return this._eAllGenericSuperTypes;
            default: return super.getContainmentValueManager(containment);
        }
    }
}

export class EDataType extends EClassifier {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EDataType {
        return new EDataType(ecoreBase.INSTANCE.EDataType, id, receiveDelta, parentInfo);
    }

    private readonly _serializable: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get serializable(): boolean {
        return this._serializable.get();
    }
    set serializable(newValue: boolean) {
        this._serializable.set(newValue);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._serializable = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EDataType_serializable, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        if (property.key === ecoreBase.INSTANCE.EDataType_serializable.key) {
            return this._serializable;
        }
        return super.getPropertyValueManager(property);
    }
}

export class EEnum extends EDataType {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EEnum {
        return new EEnum(ecoreBase.INSTANCE.EEnum, id, receiveDelta, parentInfo);
    }

    private readonly _eLiterals: $lwClassCore.RequiredMultiContainmentValueManager<EEnumLiteral>;
    get eLiterals(): EEnumLiteral[] {
        return this._eLiterals.get();
    }
    addELiterals(newValue: EEnumLiteral) {
        this._eLiterals.add(newValue);
    }
    removeELiterals(valueToRemove: EEnumLiteral) {
        this._eLiterals.remove(valueToRemove);
    }
    addELiteralsAtIndex(newValue: EEnumLiteral, index: number) {
        this._eLiterals.insertAtIndex(newValue, index);
    }
    replaceELiteralsAtIndex(movedChild: EEnumLiteral, newIndex: number) {
        this._eLiterals.replaceAtIndex(movedChild, newIndex);
    }
    moveELiterals(oldIndex: number, indexOffset: number) {
        this._eLiterals.move(oldIndex, indexOffset);
    }
    moveAndReplaceELiterals(oldIndex: number, indexOffset: number) {
        this._eLiterals.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._eLiterals = new $lwClassCore.RequiredMultiContainmentValueManager<EEnumLiteral>(ecoreBase.INSTANCE.EEnum_eLiterals, this);
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === ecoreBase.INSTANCE.EEnum_eLiterals.key) {
            return this._eLiterals;
        }
        return super.getContainmentValueManager(containment);
    }
}

export class EEnumLiteral extends ENamedElement {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EEnumLiteral {
        return new EEnumLiteral(ecoreBase.INSTANCE.EEnumLiteral, id, receiveDelta, parentInfo);
    }

    private readonly _value: $lwClassCore.RequiredPropertyValueManager<number>;
    get value(): number {
        return this._value.get();
    }
    set value(newValue: number) {
        this._value.set(newValue);
    }

    private readonly _instance: $lwClassCore.RequiredPropertyValueManager<string>;
    get instance(): string {
        return this._instance.get();
    }
    set instance(newValue: string) {
        this._instance.set(newValue);
    }

    private readonly _literal: $lwClassCore.RequiredPropertyValueManager<string>;
    get literal(): string {
        return this._literal.get();
    }
    set literal(newValue: string) {
        this._literal.set(newValue);
    }

    private readonly _eEnum: $lwClassCore.RequiredMultiContainmentValueManager<EEnum>;
    get eEnum(): EEnum[] {
        return this._eEnum.get();
    }
    addEEnum(newValue: EEnum) {
        this._eEnum.add(newValue);
    }
    removeEEnum(valueToRemove: EEnum) {
        this._eEnum.remove(valueToRemove);
    }
    addEEnumAtIndex(newValue: EEnum, index: number) {
        this._eEnum.insertAtIndex(newValue, index);
    }
    replaceEEnumAtIndex(movedChild: EEnum, newIndex: number) {
        this._eEnum.replaceAtIndex(movedChild, newIndex);
    }
    moveEEnum(oldIndex: number, indexOffset: number) {
        this._eEnum.move(oldIndex, indexOffset);
    }
    moveAndReplaceEEnum(oldIndex: number, indexOffset: number) {
        this._eEnum.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._value = new $lwClassCore.RequiredPropertyValueManager<number>(ecoreBase.INSTANCE.EEnumLiteral_value, this);
        this._instance = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EEnumLiteral_instance, this);
        this._literal = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EEnumLiteral_literal, this);
        this._eEnum = new $lwClassCore.RequiredMultiContainmentValueManager<EEnum>(ecoreBase.INSTANCE.EEnumLiteral_eEnum, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case ecoreBase.INSTANCE.EEnumLiteral_value.key: return this._value;
            case ecoreBase.INSTANCE.EEnumLiteral_instance.key: return this._instance;
            case ecoreBase.INSTANCE.EEnumLiteral_literal.key: return this._literal;
            default: return super.getPropertyValueManager(property);
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === ecoreBase.INSTANCE.EEnumLiteral_eEnum.key) {
            return this._eEnum;
        }
        return super.getContainmentValueManager(containment);
    }
}

export class EFactory extends EModelElement {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EFactory {
        return new EFactory(ecoreBase.INSTANCE.EFactory, id, receiveDelta, parentInfo);
    }

    private readonly _ePackage: $lwClassCore.RequiredMultiContainmentValueManager<EPackage>;
    get ePackage(): EPackage[] {
        return this._ePackage.get();
    }
    addEPackage(newValue: EPackage) {
        this._ePackage.add(newValue);
    }
    removeEPackage(valueToRemove: EPackage) {
        this._ePackage.remove(valueToRemove);
    }
    addEPackageAtIndex(newValue: EPackage, index: number) {
        this._ePackage.insertAtIndex(newValue, index);
    }
    replaceEPackageAtIndex(movedChild: EPackage, newIndex: number) {
        this._ePackage.replaceAtIndex(movedChild, newIndex);
    }
    moveEPackage(oldIndex: number, indexOffset: number) {
        this._ePackage.move(oldIndex, indexOffset);
    }
    moveAndReplaceEPackage(oldIndex: number, indexOffset: number) {
        this._ePackage.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._ePackage = new $lwClassCore.RequiredMultiContainmentValueManager<EPackage>(ecoreBase.INSTANCE.EFactory_ePackage, this);
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === ecoreBase.INSTANCE.EFactory_ePackage.key) {
            return this._ePackage;
        }
        return super.getContainmentValueManager(containment);
    }
}

export class EGenericType extends $lwClassCore.NodeBase {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EGenericType {
        return new EGenericType(ecoreBase.INSTANCE.EGenericType, id, receiveDelta, parentInfo);
    }

    private readonly _eUpperBound: $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>;
    get eUpperBound(): EGenericType[] {
        return this._eUpperBound.get();
    }
    addEUpperBound(newValue: EGenericType) {
        this._eUpperBound.add(newValue);
    }
    removeEUpperBound(valueToRemove: EGenericType) {
        this._eUpperBound.remove(valueToRemove);
    }
    addEUpperBoundAtIndex(newValue: EGenericType, index: number) {
        this._eUpperBound.insertAtIndex(newValue, index);
    }
    replaceEUpperBoundAtIndex(movedChild: EGenericType, newIndex: number) {
        this._eUpperBound.replaceAtIndex(movedChild, newIndex);
    }
    moveEUpperBound(oldIndex: number, indexOffset: number) {
        this._eUpperBound.move(oldIndex, indexOffset);
    }
    moveAndReplaceEUpperBound(oldIndex: number, indexOffset: number) {
        this._eUpperBound.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eTypeArguments: $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>;
    get eTypeArguments(): EGenericType[] {
        return this._eTypeArguments.get();
    }
    addETypeArguments(newValue: EGenericType) {
        this._eTypeArguments.add(newValue);
    }
    removeETypeArguments(valueToRemove: EGenericType) {
        this._eTypeArguments.remove(valueToRemove);
    }
    addETypeArgumentsAtIndex(newValue: EGenericType, index: number) {
        this._eTypeArguments.insertAtIndex(newValue, index);
    }
    replaceETypeArgumentsAtIndex(movedChild: EGenericType, newIndex: number) {
        this._eTypeArguments.replaceAtIndex(movedChild, newIndex);
    }
    moveETypeArguments(oldIndex: number, indexOffset: number) {
        this._eTypeArguments.move(oldIndex, indexOffset);
    }
    moveAndReplaceETypeArguments(oldIndex: number, indexOffset: number) {
        this._eTypeArguments.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eRawType: $lwClassCore.RequiredMultiContainmentValueManager<EClassifier>;
    get eRawType(): EClassifier[] {
        return this._eRawType.get();
    }
    addERawType(newValue: EClassifier) {
        this._eRawType.add(newValue);
    }
    removeERawType(valueToRemove: EClassifier) {
        this._eRawType.remove(valueToRemove);
    }
    addERawTypeAtIndex(newValue: EClassifier, index: number) {
        this._eRawType.insertAtIndex(newValue, index);
    }
    replaceERawTypeAtIndex(movedChild: EClassifier, newIndex: number) {
        this._eRawType.replaceAtIndex(movedChild, newIndex);
    }
    moveERawType(oldIndex: number, indexOffset: number) {
        this._eRawType.move(oldIndex, indexOffset);
    }
    moveAndReplaceERawType(oldIndex: number, indexOffset: number) {
        this._eRawType.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eLowerBound: $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>;
    get eLowerBound(): EGenericType[] {
        return this._eLowerBound.get();
    }
    addELowerBound(newValue: EGenericType) {
        this._eLowerBound.add(newValue);
    }
    removeELowerBound(valueToRemove: EGenericType) {
        this._eLowerBound.remove(valueToRemove);
    }
    addELowerBoundAtIndex(newValue: EGenericType, index: number) {
        this._eLowerBound.insertAtIndex(newValue, index);
    }
    replaceELowerBoundAtIndex(movedChild: EGenericType, newIndex: number) {
        this._eLowerBound.replaceAtIndex(movedChild, newIndex);
    }
    moveELowerBound(oldIndex: number, indexOffset: number) {
        this._eLowerBound.move(oldIndex, indexOffset);
    }
    moveAndReplaceELowerBound(oldIndex: number, indexOffset: number) {
        this._eLowerBound.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eTypeParameter: $lwClassCore.RequiredMultiContainmentValueManager<ETypeParameter>;
    get eTypeParameter(): ETypeParameter[] {
        return this._eTypeParameter.get();
    }
    addETypeParameter(newValue: ETypeParameter) {
        this._eTypeParameter.add(newValue);
    }
    removeETypeParameter(valueToRemove: ETypeParameter) {
        this._eTypeParameter.remove(valueToRemove);
    }
    addETypeParameterAtIndex(newValue: ETypeParameter, index: number) {
        this._eTypeParameter.insertAtIndex(newValue, index);
    }
    replaceETypeParameterAtIndex(movedChild: ETypeParameter, newIndex: number) {
        this._eTypeParameter.replaceAtIndex(movedChild, newIndex);
    }
    moveETypeParameter(oldIndex: number, indexOffset: number) {
        this._eTypeParameter.move(oldIndex, indexOffset);
    }
    moveAndReplaceETypeParameter(oldIndex: number, indexOffset: number) {
        this._eTypeParameter.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eClassifier: $lwClassCore.RequiredMultiContainmentValueManager<EClassifier>;
    get eClassifier(): EClassifier[] {
        return this._eClassifier.get();
    }
    addEClassifier(newValue: EClassifier) {
        this._eClassifier.add(newValue);
    }
    removeEClassifier(valueToRemove: EClassifier) {
        this._eClassifier.remove(valueToRemove);
    }
    addEClassifierAtIndex(newValue: EClassifier, index: number) {
        this._eClassifier.insertAtIndex(newValue, index);
    }
    replaceEClassifierAtIndex(movedChild: EClassifier, newIndex: number) {
        this._eClassifier.replaceAtIndex(movedChild, newIndex);
    }
    moveEClassifier(oldIndex: number, indexOffset: number) {
        this._eClassifier.move(oldIndex, indexOffset);
    }
    moveAndReplaceEClassifier(oldIndex: number, indexOffset: number) {
        this._eClassifier.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._eUpperBound = new $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>(ecoreBase.INSTANCE.EGenericType_eUpperBound, this);
        this._eTypeArguments = new $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>(ecoreBase.INSTANCE.EGenericType_eTypeArguments, this);
        this._eRawType = new $lwClassCore.RequiredMultiContainmentValueManager<EClassifier>(ecoreBase.INSTANCE.EGenericType_eRawType, this);
        this._eLowerBound = new $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>(ecoreBase.INSTANCE.EGenericType_eLowerBound, this);
        this._eTypeParameter = new $lwClassCore.RequiredMultiContainmentValueManager<ETypeParameter>(ecoreBase.INSTANCE.EGenericType_eTypeParameter, this);
        this._eClassifier = new $lwClassCore.RequiredMultiContainmentValueManager<EClassifier>(ecoreBase.INSTANCE.EGenericType_eClassifier, this);
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        switch (containment.key) {
            case ecoreBase.INSTANCE.EGenericType_eUpperBound.key: return this._eUpperBound;
            case ecoreBase.INSTANCE.EGenericType_eTypeArguments.key: return this._eTypeArguments;
            case ecoreBase.INSTANCE.EGenericType_eRawType.key: return this._eRawType;
            case ecoreBase.INSTANCE.EGenericType_eLowerBound.key: return this._eLowerBound;
            case ecoreBase.INSTANCE.EGenericType_eTypeParameter.key: return this._eTypeParameter;
            case ecoreBase.INSTANCE.EGenericType_eClassifier.key: return this._eClassifier;
            default: return super.getContainmentValueManager(containment);
        }
    }
}

export class EObject extends $lwClassCore.NodeBase {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EObject {
        return new EObject(ecoreBase.INSTANCE.EObject, id, receiveDelta, parentInfo);
    }
}

export class EOperation extends ETypedElement {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EOperation {
        return new EOperation(ecoreBase.INSTANCE.EOperation, id, receiveDelta, parentInfo);
    }

    private readonly _eContainingClass: $lwClassCore.RequiredMultiContainmentValueManager<EClass>;
    get eContainingClass(): EClass[] {
        return this._eContainingClass.get();
    }
    addEContainingClass(newValue: EClass) {
        this._eContainingClass.add(newValue);
    }
    removeEContainingClass(valueToRemove: EClass) {
        this._eContainingClass.remove(valueToRemove);
    }
    addEContainingClassAtIndex(newValue: EClass, index: number) {
        this._eContainingClass.insertAtIndex(newValue, index);
    }
    replaceEContainingClassAtIndex(movedChild: EClass, newIndex: number) {
        this._eContainingClass.replaceAtIndex(movedChild, newIndex);
    }
    moveEContainingClass(oldIndex: number, indexOffset: number) {
        this._eContainingClass.move(oldIndex, indexOffset);
    }
    moveAndReplaceEContainingClass(oldIndex: number, indexOffset: number) {
        this._eContainingClass.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eTypeParameters: $lwClassCore.RequiredMultiContainmentValueManager<ETypeParameter>;
    get eTypeParameters(): ETypeParameter[] {
        return this._eTypeParameters.get();
    }
    addETypeParameters(newValue: ETypeParameter) {
        this._eTypeParameters.add(newValue);
    }
    removeETypeParameters(valueToRemove: ETypeParameter) {
        this._eTypeParameters.remove(valueToRemove);
    }
    addETypeParametersAtIndex(newValue: ETypeParameter, index: number) {
        this._eTypeParameters.insertAtIndex(newValue, index);
    }
    replaceETypeParametersAtIndex(movedChild: ETypeParameter, newIndex: number) {
        this._eTypeParameters.replaceAtIndex(movedChild, newIndex);
    }
    moveETypeParameters(oldIndex: number, indexOffset: number) {
        this._eTypeParameters.move(oldIndex, indexOffset);
    }
    moveAndReplaceETypeParameters(oldIndex: number, indexOffset: number) {
        this._eTypeParameters.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eParameters: $lwClassCore.RequiredMultiContainmentValueManager<EParameter>;
    get eParameters(): EParameter[] {
        return this._eParameters.get();
    }
    addEParameters(newValue: EParameter) {
        this._eParameters.add(newValue);
    }
    removeEParameters(valueToRemove: EParameter) {
        this._eParameters.remove(valueToRemove);
    }
    addEParametersAtIndex(newValue: EParameter, index: number) {
        this._eParameters.insertAtIndex(newValue, index);
    }
    replaceEParametersAtIndex(movedChild: EParameter, newIndex: number) {
        this._eParameters.replaceAtIndex(movedChild, newIndex);
    }
    moveEParameters(oldIndex: number, indexOffset: number) {
        this._eParameters.move(oldIndex, indexOffset);
    }
    moveAndReplaceEParameters(oldIndex: number, indexOffset: number) {
        this._eParameters.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eExceptions: $lwClassCore.RequiredMultiContainmentValueManager<EClassifier>;
    get eExceptions(): EClassifier[] {
        return this._eExceptions.get();
    }
    addEExceptions(newValue: EClassifier) {
        this._eExceptions.add(newValue);
    }
    removeEExceptions(valueToRemove: EClassifier) {
        this._eExceptions.remove(valueToRemove);
    }
    addEExceptionsAtIndex(newValue: EClassifier, index: number) {
        this._eExceptions.insertAtIndex(newValue, index);
    }
    replaceEExceptionsAtIndex(movedChild: EClassifier, newIndex: number) {
        this._eExceptions.replaceAtIndex(movedChild, newIndex);
    }
    moveEExceptions(oldIndex: number, indexOffset: number) {
        this._eExceptions.move(oldIndex, indexOffset);
    }
    moveAndReplaceEExceptions(oldIndex: number, indexOffset: number) {
        this._eExceptions.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eGenericExceptions: $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>;
    get eGenericExceptions(): EGenericType[] {
        return this._eGenericExceptions.get();
    }
    addEGenericExceptions(newValue: EGenericType) {
        this._eGenericExceptions.add(newValue);
    }
    removeEGenericExceptions(valueToRemove: EGenericType) {
        this._eGenericExceptions.remove(valueToRemove);
    }
    addEGenericExceptionsAtIndex(newValue: EGenericType, index: number) {
        this._eGenericExceptions.insertAtIndex(newValue, index);
    }
    replaceEGenericExceptionsAtIndex(movedChild: EGenericType, newIndex: number) {
        this._eGenericExceptions.replaceAtIndex(movedChild, newIndex);
    }
    moveEGenericExceptions(oldIndex: number, indexOffset: number) {
        this._eGenericExceptions.move(oldIndex, indexOffset);
    }
    moveAndReplaceEGenericExceptions(oldIndex: number, indexOffset: number) {
        this._eGenericExceptions.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._eContainingClass = new $lwClassCore.RequiredMultiContainmentValueManager<EClass>(ecoreBase.INSTANCE.EOperation_eContainingClass, this);
        this._eTypeParameters = new $lwClassCore.RequiredMultiContainmentValueManager<ETypeParameter>(ecoreBase.INSTANCE.EOperation_eTypeParameters, this);
        this._eParameters = new $lwClassCore.RequiredMultiContainmentValueManager<EParameter>(ecoreBase.INSTANCE.EOperation_eParameters, this);
        this._eExceptions = new $lwClassCore.RequiredMultiContainmentValueManager<EClassifier>(ecoreBase.INSTANCE.EOperation_eExceptions, this);
        this._eGenericExceptions = new $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>(ecoreBase.INSTANCE.EOperation_eGenericExceptions, this);
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        switch (containment.key) {
            case ecoreBase.INSTANCE.EOperation_eContainingClass.key: return this._eContainingClass;
            case ecoreBase.INSTANCE.EOperation_eTypeParameters.key: return this._eTypeParameters;
            case ecoreBase.INSTANCE.EOperation_eParameters.key: return this._eParameters;
            case ecoreBase.INSTANCE.EOperation_eExceptions.key: return this._eExceptions;
            case ecoreBase.INSTANCE.EOperation_eGenericExceptions.key: return this._eGenericExceptions;
            default: return super.getContainmentValueManager(containment);
        }
    }
}

export class EPackage extends ENamedElement {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EPackage {
        return new EPackage(ecoreBase.INSTANCE.EPackage, id, receiveDelta, parentInfo);
    }

    private readonly _nsURI: $lwClassCore.RequiredPropertyValueManager<string>;
    get nsURI(): string {
        return this._nsURI.get();
    }
    set nsURI(newValue: string) {
        this._nsURI.set(newValue);
    }

    private readonly _nsPrefix: $lwClassCore.RequiredPropertyValueManager<string>;
    get nsPrefix(): string {
        return this._nsPrefix.get();
    }
    set nsPrefix(newValue: string) {
        this._nsPrefix.set(newValue);
    }

    private readonly _eFactoryInstance: $lwClassCore.RequiredMultiContainmentValueManager<EFactory>;
    get eFactoryInstance(): EFactory[] {
        return this._eFactoryInstance.get();
    }
    addEFactoryInstance(newValue: EFactory) {
        this._eFactoryInstance.add(newValue);
    }
    removeEFactoryInstance(valueToRemove: EFactory) {
        this._eFactoryInstance.remove(valueToRemove);
    }
    addEFactoryInstanceAtIndex(newValue: EFactory, index: number) {
        this._eFactoryInstance.insertAtIndex(newValue, index);
    }
    replaceEFactoryInstanceAtIndex(movedChild: EFactory, newIndex: number) {
        this._eFactoryInstance.replaceAtIndex(movedChild, newIndex);
    }
    moveEFactoryInstance(oldIndex: number, indexOffset: number) {
        this._eFactoryInstance.move(oldIndex, indexOffset);
    }
    moveAndReplaceEFactoryInstance(oldIndex: number, indexOffset: number) {
        this._eFactoryInstance.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eClassifiers: $lwClassCore.RequiredMultiContainmentValueManager<EClassifier>;
    get eClassifiers(): EClassifier[] {
        return this._eClassifiers.get();
    }
    addEClassifiers(newValue: EClassifier) {
        this._eClassifiers.add(newValue);
    }
    removeEClassifiers(valueToRemove: EClassifier) {
        this._eClassifiers.remove(valueToRemove);
    }
    addEClassifiersAtIndex(newValue: EClassifier, index: number) {
        this._eClassifiers.insertAtIndex(newValue, index);
    }
    replaceEClassifiersAtIndex(movedChild: EClassifier, newIndex: number) {
        this._eClassifiers.replaceAtIndex(movedChild, newIndex);
    }
    moveEClassifiers(oldIndex: number, indexOffset: number) {
        this._eClassifiers.move(oldIndex, indexOffset);
    }
    moveAndReplaceEClassifiers(oldIndex: number, indexOffset: number) {
        this._eClassifiers.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eSubpackages: $lwClassCore.RequiredMultiContainmentValueManager<EPackage>;
    get eSubpackages(): EPackage[] {
        return this._eSubpackages.get();
    }
    addESubpackages(newValue: EPackage) {
        this._eSubpackages.add(newValue);
    }
    removeESubpackages(valueToRemove: EPackage) {
        this._eSubpackages.remove(valueToRemove);
    }
    addESubpackagesAtIndex(newValue: EPackage, index: number) {
        this._eSubpackages.insertAtIndex(newValue, index);
    }
    replaceESubpackagesAtIndex(movedChild: EPackage, newIndex: number) {
        this._eSubpackages.replaceAtIndex(movedChild, newIndex);
    }
    moveESubpackages(oldIndex: number, indexOffset: number) {
        this._eSubpackages.move(oldIndex, indexOffset);
    }
    moveAndReplaceESubpackages(oldIndex: number, indexOffset: number) {
        this._eSubpackages.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eSuperPackage: $lwClassCore.RequiredMultiContainmentValueManager<EPackage>;
    get eSuperPackage(): EPackage[] {
        return this._eSuperPackage.get();
    }
    addESuperPackage(newValue: EPackage) {
        this._eSuperPackage.add(newValue);
    }
    removeESuperPackage(valueToRemove: EPackage) {
        this._eSuperPackage.remove(valueToRemove);
    }
    addESuperPackageAtIndex(newValue: EPackage, index: number) {
        this._eSuperPackage.insertAtIndex(newValue, index);
    }
    replaceESuperPackageAtIndex(movedChild: EPackage, newIndex: number) {
        this._eSuperPackage.replaceAtIndex(movedChild, newIndex);
    }
    moveESuperPackage(oldIndex: number, indexOffset: number) {
        this._eSuperPackage.move(oldIndex, indexOffset);
    }
    moveAndReplaceESuperPackage(oldIndex: number, indexOffset: number) {
        this._eSuperPackage.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._nsURI = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EPackage_nsURI, this);
        this._nsPrefix = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EPackage_nsPrefix, this);
        this._eFactoryInstance = new $lwClassCore.RequiredMultiContainmentValueManager<EFactory>(ecoreBase.INSTANCE.EPackage_eFactoryInstance, this);
        this._eClassifiers = new $lwClassCore.RequiredMultiContainmentValueManager<EClassifier>(ecoreBase.INSTANCE.EPackage_eClassifiers, this);
        this._eSubpackages = new $lwClassCore.RequiredMultiContainmentValueManager<EPackage>(ecoreBase.INSTANCE.EPackage_eSubpackages, this);
        this._eSuperPackage = new $lwClassCore.RequiredMultiContainmentValueManager<EPackage>(ecoreBase.INSTANCE.EPackage_eSuperPackage, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case ecoreBase.INSTANCE.EPackage_nsURI.key: return this._nsURI;
            case ecoreBase.INSTANCE.EPackage_nsPrefix.key: return this._nsPrefix;
            default: return super.getPropertyValueManager(property);
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        switch (containment.key) {
            case ecoreBase.INSTANCE.EPackage_eFactoryInstance.key: return this._eFactoryInstance;
            case ecoreBase.INSTANCE.EPackage_eClassifiers.key: return this._eClassifiers;
            case ecoreBase.INSTANCE.EPackage_eSubpackages.key: return this._eSubpackages;
            case ecoreBase.INSTANCE.EPackage_eSuperPackage.key: return this._eSuperPackage;
            default: return super.getContainmentValueManager(containment);
        }
    }
}

export class EParameter extends ETypedElement {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EParameter {
        return new EParameter(ecoreBase.INSTANCE.EParameter, id, receiveDelta, parentInfo);
    }

    private readonly _eOperation: $lwClassCore.RequiredMultiContainmentValueManager<EOperation>;
    get eOperation(): EOperation[] {
        return this._eOperation.get();
    }
    addEOperation(newValue: EOperation) {
        this._eOperation.add(newValue);
    }
    removeEOperation(valueToRemove: EOperation) {
        this._eOperation.remove(valueToRemove);
    }
    addEOperationAtIndex(newValue: EOperation, index: number) {
        this._eOperation.insertAtIndex(newValue, index);
    }
    replaceEOperationAtIndex(movedChild: EOperation, newIndex: number) {
        this._eOperation.replaceAtIndex(movedChild, newIndex);
    }
    moveEOperation(oldIndex: number, indexOffset: number) {
        this._eOperation.move(oldIndex, indexOffset);
    }
    moveAndReplaceEOperation(oldIndex: number, indexOffset: number) {
        this._eOperation.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._eOperation = new $lwClassCore.RequiredMultiContainmentValueManager<EOperation>(ecoreBase.INSTANCE.EParameter_eOperation, this);
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === ecoreBase.INSTANCE.EParameter_eOperation.key) {
            return this._eOperation;
        }
        return super.getContainmentValueManager(containment);
    }
}

export class EReference extends EStructuralFeature {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EReference {
        return new EReference(ecoreBase.INSTANCE.EReference, id, receiveDelta, parentInfo);
    }

    private readonly _ecorecontainment: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get ecorecontainment(): boolean {
        return this._ecorecontainment.get();
    }
    set ecorecontainment(newValue: boolean) {
        this._ecorecontainment.set(newValue);
    }

    private readonly _container: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get container(): boolean {
        return this._container.get();
    }
    set container(newValue: boolean) {
        this._container.set(newValue);
    }

    private readonly _resolveProxies: $lwClassCore.RequiredPropertyValueManager<boolean>;
    get resolveProxies(): boolean {
        return this._resolveProxies.get();
    }
    set resolveProxies(newValue: boolean) {
        this._resolveProxies.set(newValue);
    }

    private readonly _eOpposite: $lwClassCore.RequiredMultiContainmentValueManager<EReference>;
    get eOpposite(): EReference[] {
        return this._eOpposite.get();
    }
    addEOpposite(newValue: EReference) {
        this._eOpposite.add(newValue);
    }
    removeEOpposite(valueToRemove: EReference) {
        this._eOpposite.remove(valueToRemove);
    }
    addEOppositeAtIndex(newValue: EReference, index: number) {
        this._eOpposite.insertAtIndex(newValue, index);
    }
    replaceEOppositeAtIndex(movedChild: EReference, newIndex: number) {
        this._eOpposite.replaceAtIndex(movedChild, newIndex);
    }
    moveEOpposite(oldIndex: number, indexOffset: number) {
        this._eOpposite.move(oldIndex, indexOffset);
    }
    moveAndReplaceEOpposite(oldIndex: number, indexOffset: number) {
        this._eOpposite.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eReferenceType: $lwClassCore.RequiredMultiContainmentValueManager<EClass>;
    get eReferenceType(): EClass[] {
        return this._eReferenceType.get();
    }
    addEReferenceType(newValue: EClass) {
        this._eReferenceType.add(newValue);
    }
    removeEReferenceType(valueToRemove: EClass) {
        this._eReferenceType.remove(valueToRemove);
    }
    addEReferenceTypeAtIndex(newValue: EClass, index: number) {
        this._eReferenceType.insertAtIndex(newValue, index);
    }
    replaceEReferenceTypeAtIndex(movedChild: EClass, newIndex: number) {
        this._eReferenceType.replaceAtIndex(movedChild, newIndex);
    }
    moveEReferenceType(oldIndex: number, indexOffset: number) {
        this._eReferenceType.move(oldIndex, indexOffset);
    }
    moveAndReplaceEReferenceType(oldIndex: number, indexOffset: number) {
        this._eReferenceType.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _eKeys: $lwClassCore.RequiredMultiContainmentValueManager<EAttribute>;
    get eKeys(): EAttribute[] {
        return this._eKeys.get();
    }
    addEKeys(newValue: EAttribute) {
        this._eKeys.add(newValue);
    }
    removeEKeys(valueToRemove: EAttribute) {
        this._eKeys.remove(valueToRemove);
    }
    addEKeysAtIndex(newValue: EAttribute, index: number) {
        this._eKeys.insertAtIndex(newValue, index);
    }
    replaceEKeysAtIndex(movedChild: EAttribute, newIndex: number) {
        this._eKeys.replaceAtIndex(movedChild, newIndex);
    }
    moveEKeys(oldIndex: number, indexOffset: number) {
        this._eKeys.move(oldIndex, indexOffset);
    }
    moveAndReplaceEKeys(oldIndex: number, indexOffset: number) {
        this._eKeys.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._ecorecontainment = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EReference_ecorecontainment, this);
        this._container = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EReference_container, this);
        this._resolveProxies = new $lwClassCore.RequiredPropertyValueManager<boolean>(ecoreBase.INSTANCE.EReference_resolveProxies, this);
        this._eOpposite = new $lwClassCore.RequiredMultiContainmentValueManager<EReference>(ecoreBase.INSTANCE.EReference_eOpposite, this);
        this._eReferenceType = new $lwClassCore.RequiredMultiContainmentValueManager<EClass>(ecoreBase.INSTANCE.EReference_eReferenceType, this);
        this._eKeys = new $lwClassCore.RequiredMultiContainmentValueManager<EAttribute>(ecoreBase.INSTANCE.EReference_eKeys, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case ecoreBase.INSTANCE.EReference_ecorecontainment.key: return this._ecorecontainment;
            case ecoreBase.INSTANCE.EReference_container.key: return this._container;
            case ecoreBase.INSTANCE.EReference_resolveProxies.key: return this._resolveProxies;
            default: return super.getPropertyValueManager(property);
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        switch (containment.key) {
            case ecoreBase.INSTANCE.EReference_eOpposite.key: return this._eOpposite;
            case ecoreBase.INSTANCE.EReference_eReferenceType.key: return this._eReferenceType;
            case ecoreBase.INSTANCE.EReference_eKeys.key: return this._eKeys;
            default: return super.getContainmentValueManager(containment);
        }
    }
}

export class EStringToStringMapEntry extends $lwClassCore.NodeBase {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): EStringToStringMapEntry {
        return new EStringToStringMapEntry(ecoreBase.INSTANCE.EStringToStringMapEntry, id, receiveDelta, parentInfo);
    }

    private readonly _key: $lwClassCore.RequiredPropertyValueManager<string>;
    get key(): string {
        return this._key.get();
    }
    set key(newValue: string) {
        this._key.set(newValue);
    }

    private readonly _value: $lwClassCore.RequiredPropertyValueManager<string>;
    get value(): string {
        return this._value.get();
    }
    set value(newValue: string) {
        this._value.set(newValue);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._key = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EStringToStringMapEntry_key, this);
        this._value = new $lwClassCore.RequiredPropertyValueManager<string>(ecoreBase.INSTANCE.EStringToStringMapEntry_value, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case ecoreBase.INSTANCE.EStringToStringMapEntry_key.key: return this._key;
            case ecoreBase.INSTANCE.EStringToStringMapEntry_value.key: return this._value;
            default: return super.getPropertyValueManager(property);
        }
    }
}

export class ETypeParameter extends ENamedElement {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): ETypeParameter {
        return new ETypeParameter(ecoreBase.INSTANCE.ETypeParameter, id, receiveDelta, parentInfo);
    }

    private readonly _eBounds: $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>;
    get eBounds(): EGenericType[] {
        return this._eBounds.get();
    }
    addEBounds(newValue: EGenericType) {
        this._eBounds.add(newValue);
    }
    removeEBounds(valueToRemove: EGenericType) {
        this._eBounds.remove(valueToRemove);
    }
    addEBoundsAtIndex(newValue: EGenericType, index: number) {
        this._eBounds.insertAtIndex(newValue, index);
    }
    replaceEBoundsAtIndex(movedChild: EGenericType, newIndex: number) {
        this._eBounds.replaceAtIndex(movedChild, newIndex);
    }
    moveEBounds(oldIndex: number, indexOffset: number) {
        this._eBounds.move(oldIndex, indexOffset);
    }
    moveAndReplaceEBounds(oldIndex: number, indexOffset: number) {
        this._eBounds.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._eBounds = new $lwClassCore.RequiredMultiContainmentValueManager<EGenericType>(ecoreBase.INSTANCE.ETypeParameter_eBounds, this);
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === ecoreBase.INSTANCE.ETypeParameter_eBounds.key) {
            return this._eBounds;
        }
        return super.getContainmentValueManager(containment);
    }
}

