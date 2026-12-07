/*
 * language's metadata:
 *     name:    library
 *     version: 1
 *     key:     library
 *     id:      library
 */


import * as $lwClassCore from "@lionweb/class-core";
import * as $lwCore from "@lionweb/core";
import * as $lwJson from "@lionweb/json";

export class libraryBase implements $lwClassCore.ILanguageBase {

    private readonly _language: $lwCore.Language = new $lwCore.Language("library", "1", "library", "library");
    get language(): $lwCore.Language {
        this.ensureWiredUp();
        return this._language;
    }

    public readonly _BookCategory = new $lwCore.Enumeration(this._language, "BookCategory", "library-BookCategory", "library-BookCategory");
    get BookCategory(): $lwCore.Enumeration {
        this.ensureWiredUp();
        return this._BookCategory;
    }
    private readonly _BookCategory_ScienceFiction = new $lwCore.EnumerationLiteral(this._BookCategory, "ScienceFiction", "library-BookCategory-ScienceFiction", "library-BookCategory-ScienceFiction");
    get BookCategory_ScienceFiction(): $lwCore.EnumerationLiteral {
        this.ensureWiredUp();
        return this._BookCategory_ScienceFiction;
    }
    private readonly _BookCategory_Biographie = new $lwCore.EnumerationLiteral(this._BookCategory, "Biographie", "library-BookCategory-Biographie", "library-BookCategory-Biographie");
    get BookCategory_Biographie(): $lwCore.EnumerationLiteral {
        this.ensureWiredUp();
        return this._BookCategory_Biographie;
    }
    private readonly _BookCategory_Mistery = new $lwCore.EnumerationLiteral(this._BookCategory, "Mistery", "library-BookCategory-Mistery", "library-BookCategory-Mistery");
    get BookCategory_Mistery(): $lwCore.EnumerationLiteral {
        this.ensureWiredUp();
        return this._BookCategory_Mistery;
    }

    public readonly _Book = new $lwCore.Concept(this._language, "Book", "library-Book", "library-Book", $lwCore.ConceptModifier.concrete);
    get Book(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._Book;
    }
    private readonly _Book_title = new $lwCore.Property(this._Book, "title", "library-Book-title", "library-Book-title");
    get Book_title(): $lwCore.Property {
        this.ensureWiredUp();
        return this._Book_title;
    }
    private readonly _Book_pages = new $lwCore.Property(this._Book, "pages", "library-Book-pages", "library-Book-pages");
    get Book_pages(): $lwCore.Property {
        this.ensureWiredUp();
        return this._Book_pages;
    }
    private readonly _Book_category = new $lwCore.Property(this._Book, "category", "library-Book-category", "library-Book-category");
    get Book_category(): $lwCore.Property {
        this.ensureWiredUp();
        return this._Book_category;
    }
    private readonly _Book_authors = new $lwCore.Containment(this._Book, "authors", "library-Book-authors", "library-Book-authors").isMultiple();
    get Book_authors(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._Book_authors;
    }

    public readonly _Employee = new $lwCore.Concept(this._language, "Employee", "library-Employee", "library-Employee", $lwCore.ConceptModifier.concrete);
    get Employee(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._Employee;
    }
    private readonly _Employee_name = new $lwCore.Property(this._Employee, "name", "library-Employee-name", "library-Employee-name");
    get Employee_name(): $lwCore.Property {
        this.ensureWiredUp();
        return this._Employee_name;
    }
    private readonly _Employee_age = new $lwCore.Property(this._Employee, "age", "library-Employee-age", "library-Employee-age");
    get Employee_age(): $lwCore.Property {
        this.ensureWiredUp();
        return this._Employee_age;
    }

    public readonly _Library = new $lwCore.Concept(this._language, "Library", "library-Library", "library-Library", $lwCore.ConceptModifier.concrete);
    get Library(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._Library;
    }
    private readonly _Library_name = new $lwCore.Property(this._Library, "name", "library-Library-name", "library-Library-name");
    get Library_name(): $lwCore.Property {
        this.ensureWiredUp();
        return this._Library_name;
    }
    private readonly _Library_address = new $lwCore.Property(this._Library, "address", "library-Library-address", "library-Library-address");
    get Library_address(): $lwCore.Property {
        this.ensureWiredUp();
        return this._Library_address;
    }
    private readonly _Library_employees = new $lwCore.Containment(this._Library, "employees", "library-Library-employees", "library-Library-employees").isMultiple();
    get Library_employees(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._Library_employees;
    }
    private readonly _Library_writers = new $lwCore.Containment(this._Library, "writers", "library-Library-writers", "library-Library-writers").isMultiple();
    get Library_writers(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._Library_writers;
    }
    private readonly _Library_books = new $lwCore.Containment(this._Library, "books", "library-Library-books", "library-Library-books").isMultiple();
    get Library_books(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._Library_books;
    }

    public readonly _Writer = new $lwCore.Concept(this._language, "Writer", "library-Writer", "library-Writer", $lwCore.ConceptModifier.concrete);
    get Writer(): $lwCore.Concept {
        this.ensureWiredUp();
        return this._Writer;
    }
    private readonly _Writer_name = new $lwCore.Property(this._Writer, "name", "library-Writer-name", "library-Writer-name");
    get Writer_name(): $lwCore.Property {
        this.ensureWiredUp();
        return this._Writer_name;
    }
    private readonly _Writer_books = new $lwCore.Containment(this._Writer, "books", "library-Writer-books", "library-Writer-books").isMultiple();
    get Writer_books(): $lwCore.Containment {
        this.ensureWiredUp();
        return this._Writer_books;
    }

    private _wiredUp: boolean = false;
    private ensureWiredUp() {
        if (this._wiredUp) {
            return;
        }
        this._language.havingEntities(this._BookCategory, this._Book, this._Employee, this._Library, this._Writer);
        this._BookCategory.havingLiterals(this._BookCategory_ScienceFiction, this._BookCategory_Biographie, this._BookCategory_Mistery);
        this._Book.havingFeatures(this._Book_title, this._Book_pages, this._Book_category, this._Book_authors);
        this._Book_title.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._Book_pages.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Integer);
        this._Book_category.ofType(this._BookCategory);
        this._Book_authors.ofType(this._Writer);
        this._Employee.havingFeatures(this._Employee_name, this._Employee_age);
        this._Employee_name.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._Employee_age.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._Integer);
        this._Library.havingFeatures(this._Library_name, this._Library_address, this._Library_employees, this._Library_writers, this._Library_books);
        this._Library_name.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._Library_address.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._Library_employees.ofType(this._Employee);
        this._Library_writers.ofType(this._Writer);
        this._Library_books.ofType(this._Book);
        this._Writer.havingFeatures(this._Writer_name, this._Writer_books);
        this._Writer_name.ofType($lwClassCore.LionCore_builtinsBase.INSTANCE._String);
        this._Writer_books.ofType(this._Book);
        this._wiredUp = true;
    }

    factory(receiveDelta?: $lwClassCore.DeltaReceiver): $lwClassCore.NodeBaseFactory {
        return (classifier: $lwCore.Classifier, id: $lwJson.LionWebId) => {
            switch (classifier.key) {
                case this._Book.key: return Book.create(id, receiveDelta);
                case this._Employee.key: return Employee.create(id, receiveDelta);
                case this._Library.key: return Library.create(id, receiveDelta);
                case this._Writer.key: return Writer.create(id, receiveDelta);
                default: {
                    const {language} = classifier;
                    throw new Error(`can't instantiate ${classifier.name} (key=${classifier.key}): classifier is not known in language ${language.name} (key=${language.key}, version=${language.version})`);
                }
            }
        }
    }

    enumLiteralFrom<EnumType>(enumerationLiteral: $lwCore.EnumerationLiteral): EnumType {
        const {enumeration} = enumerationLiteral;
        if (enumeration.key === this._BookCategory.key) {
            return enumerationLiteral.key as EnumType;
        }
        const {language} = enumeration;
        throw new Error(`enumeration with key ${enumeration.key} is not known in language ${language.name} (key=${language.key}, version=${language.version})`);
    }

    public static readonly INSTANCE = new libraryBase();
}


export enum BookCategory {
    ScienceFiction = "library-BookCategory-ScienceFiction",
    Biographie = "library-BookCategory-Biographie",
    Mistery = "library-BookCategory-Mistery"
}

export class Book extends $lwClassCore.NodeBase {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): Book {
        return new Book(libraryBase.INSTANCE.Book, id, receiveDelta, parentInfo);
    }

    private readonly _title: $lwClassCore.RequiredPropertyValueManager<string>;
    get title(): string {
        return this._title.get();
    }
    set title(newValue: string) {
        this._title.set(newValue);
    }

    private readonly _pages: $lwClassCore.RequiredPropertyValueManager<number>;
    get pages(): number {
        return this._pages.get();
    }
    set pages(newValue: number) {
        this._pages.set(newValue);
    }

    private readonly _category: $lwClassCore.RequiredPropertyValueManager<BookCategory>;
    get category(): BookCategory {
        return this._category.get();
    }
    set category(newValue: BookCategory) {
        this._category.set(newValue);
    }

    private readonly _authors: $lwClassCore.RequiredMultiContainmentValueManager<Writer>;
    get authors(): Writer[] {
        return this._authors.get();
    }
    addAuthors(newValue: Writer) {
        this._authors.add(newValue);
    }
    removeAuthors(valueToRemove: Writer) {
        this._authors.remove(valueToRemove);
    }
    addAuthorsAtIndex(newValue: Writer, index: number) {
        this._authors.insertAtIndex(newValue, index);
    }
    replaceAuthorsAtIndex(movedChild: Writer, newIndex: number) {
        this._authors.replaceAtIndex(movedChild, newIndex);
    }
    moveAuthors(oldIndex: number, indexOffset: number) {
        this._authors.move(oldIndex, indexOffset);
    }
    moveAndReplaceAuthors(oldIndex: number, indexOffset: number) {
        this._authors.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._title = new $lwClassCore.RequiredPropertyValueManager<string>(libraryBase.INSTANCE.Book_title, this);
        this._pages = new $lwClassCore.RequiredPropertyValueManager<number>(libraryBase.INSTANCE.Book_pages, this);
        this._category = new $lwClassCore.RequiredPropertyValueManager<BookCategory>(libraryBase.INSTANCE.Book_category, this);
        this._authors = new $lwClassCore.RequiredMultiContainmentValueManager<Writer>(libraryBase.INSTANCE.Book_authors, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case libraryBase.INSTANCE.Book_title.key: return this._title;
            case libraryBase.INSTANCE.Book_pages.key: return this._pages;
            case libraryBase.INSTANCE.Book_category.key: return this._category;
            default: return super.getPropertyValueManager(property);
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === libraryBase.INSTANCE.Book_authors.key) {
            return this._authors;
        }
        return super.getContainmentValueManager(containment);
    }
}

export class Employee extends $lwClassCore.NodeBase {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): Employee {
        return new Employee(libraryBase.INSTANCE.Employee, id, receiveDelta, parentInfo);
    }

    private readonly _name: $lwClassCore.RequiredPropertyValueManager<string>;
    get name(): string {
        return this._name.get();
    }
    set name(newValue: string) {
        this._name.set(newValue);
    }

    private readonly _age: $lwClassCore.RequiredPropertyValueManager<number>;
    get age(): number {
        return this._age.get();
    }
    set age(newValue: number) {
        this._age.set(newValue);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._name = new $lwClassCore.RequiredPropertyValueManager<string>(libraryBase.INSTANCE.Employee_name, this);
        this._age = new $lwClassCore.RequiredPropertyValueManager<number>(libraryBase.INSTANCE.Employee_age, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case libraryBase.INSTANCE.Employee_name.key: return this._name;
            case libraryBase.INSTANCE.Employee_age.key: return this._age;
            default: return super.getPropertyValueManager(property);
        }
    }
}

export class Library extends $lwClassCore.NodeBase {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): Library {
        return new Library(libraryBase.INSTANCE.Library, id, receiveDelta, parentInfo);
    }

    private readonly _name: $lwClassCore.RequiredPropertyValueManager<string>;
    get name(): string {
        return this._name.get();
    }
    set name(newValue: string) {
        this._name.set(newValue);
    }

    private readonly _address: $lwClassCore.RequiredPropertyValueManager<string>;
    get address(): string {
        return this._address.get();
    }
    set address(newValue: string) {
        this._address.set(newValue);
    }

    private readonly _employees: $lwClassCore.RequiredMultiContainmentValueManager<Employee>;
    get employees(): Employee[] {
        return this._employees.get();
    }
    addEmployees(newValue: Employee) {
        this._employees.add(newValue);
    }
    removeEmployees(valueToRemove: Employee) {
        this._employees.remove(valueToRemove);
    }
    addEmployeesAtIndex(newValue: Employee, index: number) {
        this._employees.insertAtIndex(newValue, index);
    }
    replaceEmployeesAtIndex(movedChild: Employee, newIndex: number) {
        this._employees.replaceAtIndex(movedChild, newIndex);
    }
    moveEmployees(oldIndex: number, indexOffset: number) {
        this._employees.move(oldIndex, indexOffset);
    }
    moveAndReplaceEmployees(oldIndex: number, indexOffset: number) {
        this._employees.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _writers: $lwClassCore.RequiredMultiContainmentValueManager<Writer>;
    get writers(): Writer[] {
        return this._writers.get();
    }
    addWriters(newValue: Writer) {
        this._writers.add(newValue);
    }
    removeWriters(valueToRemove: Writer) {
        this._writers.remove(valueToRemove);
    }
    addWritersAtIndex(newValue: Writer, index: number) {
        this._writers.insertAtIndex(newValue, index);
    }
    replaceWritersAtIndex(movedChild: Writer, newIndex: number) {
        this._writers.replaceAtIndex(movedChild, newIndex);
    }
    moveWriters(oldIndex: number, indexOffset: number) {
        this._writers.move(oldIndex, indexOffset);
    }
    moveAndReplaceWriters(oldIndex: number, indexOffset: number) {
        this._writers.moveAndReplace(oldIndex, indexOffset);
    }

    private readonly _books: $lwClassCore.RequiredMultiContainmentValueManager<Book>;
    get books(): Book[] {
        return this._books.get();
    }
    addBooks(newValue: Book) {
        this._books.add(newValue);
    }
    removeBooks(valueToRemove: Book) {
        this._books.remove(valueToRemove);
    }
    addBooksAtIndex(newValue: Book, index: number) {
        this._books.insertAtIndex(newValue, index);
    }
    replaceBooksAtIndex(movedChild: Book, newIndex: number) {
        this._books.replaceAtIndex(movedChild, newIndex);
    }
    moveBooks(oldIndex: number, indexOffset: number) {
        this._books.move(oldIndex, indexOffset);
    }
    moveAndReplaceBooks(oldIndex: number, indexOffset: number) {
        this._books.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._name = new $lwClassCore.RequiredPropertyValueManager<string>(libraryBase.INSTANCE.Library_name, this);
        this._address = new $lwClassCore.RequiredPropertyValueManager<string>(libraryBase.INSTANCE.Library_address, this);
        this._employees = new $lwClassCore.RequiredMultiContainmentValueManager<Employee>(libraryBase.INSTANCE.Library_employees, this);
        this._writers = new $lwClassCore.RequiredMultiContainmentValueManager<Writer>(libraryBase.INSTANCE.Library_writers, this);
        this._books = new $lwClassCore.RequiredMultiContainmentValueManager<Book>(libraryBase.INSTANCE.Library_books, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        switch (property.key) {
            case libraryBase.INSTANCE.Library_name.key: return this._name;
            case libraryBase.INSTANCE.Library_address.key: return this._address;
            default: return super.getPropertyValueManager(property);
        }
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        switch (containment.key) {
            case libraryBase.INSTANCE.Library_employees.key: return this._employees;
            case libraryBase.INSTANCE.Library_writers.key: return this._writers;
            case libraryBase.INSTANCE.Library_books.key: return this._books;
            default: return super.getContainmentValueManager(containment);
        }
    }
}

export class Writer extends $lwClassCore.NodeBase {
    static create(id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage): Writer {
        return new Writer(libraryBase.INSTANCE.Writer, id, receiveDelta, parentInfo);
    }

    private readonly _name: $lwClassCore.RequiredPropertyValueManager<string>;
    get name(): string {
        return this._name.get();
    }
    set name(newValue: string) {
        this._name.set(newValue);
    }

    private readonly _books: $lwClassCore.RequiredMultiContainmentValueManager<Book>;
    get books(): Book[] {
        return this._books.get();
    }
    addBooks(newValue: Book) {
        this._books.add(newValue);
    }
    removeBooks(valueToRemove: Book) {
        this._books.remove(valueToRemove);
    }
    addBooksAtIndex(newValue: Book, index: number) {
        this._books.insertAtIndex(newValue, index);
    }
    replaceBooksAtIndex(movedChild: Book, newIndex: number) {
        this._books.replaceAtIndex(movedChild, newIndex);
    }
    moveBooks(oldIndex: number, indexOffset: number) {
        this._books.move(oldIndex, indexOffset);
    }
    moveAndReplaceBooks(oldIndex: number, indexOffset: number) {
        this._books.moveAndReplace(oldIndex, indexOffset);
    }

    public constructor(classifier: $lwCore.Classifier, id: $lwJson.LionWebId, receiveDelta?: $lwClassCore.DeltaReceiver, parentInfo?: $lwClassCore.Parentage) {
        super(classifier, id, receiveDelta, parentInfo);
        this._name = new $lwClassCore.RequiredPropertyValueManager<string>(libraryBase.INSTANCE.Writer_name, this);
        this._books = new $lwClassCore.RequiredMultiContainmentValueManager<Book>(libraryBase.INSTANCE.Writer_books, this);
    }

    override getPropertyValueManager(property: $lwCore.Property): $lwClassCore.PropertyValueManager<unknown> {
        if (property.key === libraryBase.INSTANCE.Writer_name.key) {
            return this._name;
        }
        return super.getPropertyValueManager(property);
    }

    override getContainmentValueManager(containment: $lwCore.Containment): $lwClassCore.ContainmentValueManager<$lwClassCore.INodeBase> {
        if (containment.key === libraryBase.INSTANCE.Writer_books.key) {
            return this._books;
        }
        return super.getContainmentValueManager(containment);
    }
}

