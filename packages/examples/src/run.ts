import { asTreeTextWith } from "@lionweb/class-core"
import { generateLanguage } from "@lionweb/class-core-generator"
import { isINamed, LionWebVersions, nameOf, serializeLanguagesFor } from "@lionweb/core"
import { mapFrom } from "@lionweb/ts-utils"
import { writeJsonAsFileSync } from "@lionweb/node-utils"
import { languageAsText } from "@lionweb/utilities"
import {
    asLionWebLanguage,
    EPackage,
    inheritanceAsPlantUMLOf,
    isEClass,
    readEcoreFile,
    ReaderOptions,
    TransformerOptions,
    verbalizationOfStatisticsFor
} from "@lionweb-xml/lionweb-ecore"
import { readFile, writeFile } from "fs/promises"
import { join } from "path"
import { parseStringPromise } from "xml2js"


type RunOptions = Partial<{
    reader: ReaderOptions
    transformer: TransformerOptions
    postReadAdjustment?: (ePackage: EPackage) => void
}>

const lionWebVersion = LionWebVersions.v2023_1

const runOnce = async (filePath: string, options?: RunOptions) => {
    const path = filePath.substring(0, filePath.lastIndexOf("/"))
    const fileNameWithExtension = filePath.substring(filePath.lastIndexOf("/") + 1)
    const [fileName] = fileNameWithExtension.split(".")

    console.log(`reading Ecore file <${fileName}.ecore>:`)
    const xmlAsString = await readFile(filePath, { encoding: "utf8" })
    const xmlAsJson = await parseStringPromise(xmlAsString)
    // write result of parsing XML file using xml2js verbatim to a file, for introspection and type discovery:
    writeJsonAsFileSync(join(path, `${fileName}-parsed-as-.json`), xmlAsJson)

    const ePackage = await readEcoreFile(join(path, `${fileName}.ecore`), options?.reader)
    if (options?.postReadAdjustment !== undefined) {
        options.postReadAdjustment(ePackage)
    }

    await writeFile(join(path, `${fileName}.read.txt`), asTreeTextWith((node) => isINamed(node) ? node.name : node.id)([ePackage]))
    if (ePackage.eClassifiers.filter(isEClass).length > 0) {
        await writeFile(join(path, `${fileName}-inheritance.puml`), inheritanceAsPlantUMLOf(ePackage))
    }

    console.log(`transforming EPackage "${ePackage.name}" to a LionWeb language:`)
    const language = asLionWebLanguage(ePackage, "1", options?.transformer)
    writeJsonAsFileSync(join(path, `${fileName}.mapped-language.json`), serializeLanguagesFor({ languages: [language] }))
    await writeFile(join(path, `${fileName}.mapped-language.txt`), languageAsText(language))

    generateLanguage(language, "src/gen", lionWebVersion)

    console.log(`...done generating artifacts for Ecore file: ${fileName}`)
    console.log(verbalizationOfStatisticsFor(ePackage))
    console.log()

    return ePackage
}


await runOnce("artifacts/ecore/Ecore.ecore")
await runOnce("artifacts/library/library.ecore")
await runOnce("artifacts/sysmlv2/kerml_lionweb.ecore")
await runOnce("artifacts/sysmlv2/SysML_lionweb.ecore")

const { primitiveTypes } = lionWebVersion.builtinsFacade

const types = await runOnce("artifacts/sysmlv2/types.ecore", { transformer: { eDataTypesToPrimitiveTypes: true } })
const typesByName = mapFrom(types.eClassifiers, nameOf, (v) => v)
const typesRefPrefix = "ecore:EDataType ../../org.eclipse.uml2.types/model/Types.ecore#//"
await runOnce("artifacts/sysmlv2/kerml.ecore", {
    reader: {
        externalETypeResolver: (eTypeRef: string) =>
            eTypeRef.startsWith(typesRefPrefix)
                ? typesByName[eTypeRef.substring(typesRefPrefix.length)]
                : undefined
    },
    transformer: {
        customEDataTypeToLionWebPrimitiveType: ({name}) => {
            switch (name) {
                case "Boolean": return primitiveTypes.booleanDataType
                case "Integer": return primitiveTypes.integerDataType
                case "String": return primitiveTypes.stringDataType
                default: return undefined
            }
        },
        rectifyMultipleInheritance: true
    }
})
await runOnce("artifacts/sysmlv2/SysML.ecore", {
    transformer: {
        rectifyMultipleInheritance: true
    }
})

