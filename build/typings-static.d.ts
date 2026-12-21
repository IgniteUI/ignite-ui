// What the API documentation in the sources does not cover. typings.mjs puts this at the start of
// the typings it generates; everything else in them comes from the comments.

/** The names of the documented options of a widget. */
type IgOptionName<T> = keyof { [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K] };

/** The value of an option of a widget. */
type IgOptionValue<T, K extends keyof T> = Exclude<T[K], undefined | null>;

/** A class made with the extend method of another one: $.ig.EditorProvider.extend({ … }). */
interface IgExtendedClass<C extends new (...args: any[]) => any, T> {
    new (...args: any[]): Omit<InstanceType<C>, keyof T> & T;

    extend<D extends new (...args: any[]) => any, U extends object>(this: D, members: U & ThisType<any>): IgExtendedClass<D, U>;
}

interface IgLoaderSettings {
    /** The path to the scripts of the product, the folder with the modules folder. */
    scriptPath: string;

    /** The path to the style sheets of the product, the folder with the themes and structure folders. */
    cssPath: string;

    /** The controls and features to load, separated by commas: "igGrid.Paging.Sorting,igCombo". */
    resources?: string | undefined;

    theme?: string | undefined;

    /** Called when the resources are loaded. */
    ready?: Function | undefined;

    localePath?: string | undefined;

    locale?: string | undefined;

    autoDetectLocale?: boolean | undefined;

    regional?: string | undefined;

    /** Called when the scripts are loaded, before the widgets are created. */
    preinit?: Function | undefined;
}

interface IgLoader {
    settings?: IgLoaderSettings | undefined;

    load(resources: string, callback?: Function, preinit?: Function): IgLoader;

    preinit(callback: Function): IgLoader;
}

/** The members of $.ig. The classes are added to it below. */
interface IgniteUIStatic {
    regional?: any;

    util?: any;

    OlapUtilities: any;

    /** Renders data with a template of the Infragistics templating engine. */
    tmpl(template: string, data: any, ...args: any[]): string;

    /** Loads the scripts and style sheets of controls on demand. */
    loader(options: IgLoaderSettings): IgLoader;
    loader(callback: Function): IgLoader;
    loader(resources: string, callback: Function): IgLoader;
    loader(): IgLoader;

    /** Formats a value the way the grids and editors do. */
    formatter(
        val: number | string | Date,
        type: string,
        format: string,
        notTemplate?: boolean,
        enableUTCDates?: boolean,
        dateOffset?: any,
        displayStyle?: string,
        labelText?: string,
        tabIndex?: string | number,
        reg?: any,
    ): string;
}

interface JQueryStatic {
    ig: IgniteUIStatic;
}
