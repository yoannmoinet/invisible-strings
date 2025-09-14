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
