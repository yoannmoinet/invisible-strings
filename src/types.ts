/**
 * Type tuples more precisely.
 * This is used to define the length of the tuple.
 * @param TItem The type of the items in the tuple
 * @param TLength The length of the tuple
 * @returns A tuple of the specified length
 */
export type Tuple<TItem, TLength extends number> = [TItem, ...TItem[]] & { length: TLength };

/**
 * Type for character mappings.
 */
export type Dictionary = Map<string, { translation: string; code: number }>;

export type Instance = {
    /**
     * The dictionary used for character mapping in this instance.
     * @type {Dictionary}
     */
    dictionary: Dictionary;
    /**
     * Converts a normal string into a string of invisible characters
     * @param input The string to be converted
     * @returns String with characters converted to invisible Unicode characters
     */
    toInvisible: (input: string) => string;
    /**
     * Converts a string of invisible characters back to a normal string
     * @param input The string of invisible characters to convert back
     * @returns The decoded normal string
     */
    fromInvisible: (input: string) => string;
    /**
     * Tagged template string helper to convert a string into invisible characters
     * @param strings The template string parts
     * @param values The values to be interpolated into the template string
     * @returns String with characters converted to invisible Unicode characters
     */
    invisible: (strings: TemplateStringsArray, ...values: string[]) => string;
    /**
     * Tagged template string helper to convert invisible characters back to a normal string
     * @param strings The template string parts
     * @param values The values to be interpolated into the template string
     * @returns The decoded normal string
     */
    visible: (strings: TemplateStringsArray, ...values: string[]) => string;
};

export type Factory = (initialDictionary?: Dictionary) => Instance;
