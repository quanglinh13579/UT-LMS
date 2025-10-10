import { useMemo } from "react"
/** 
 @param {String} query 
 @param {Array} list
 @param {Array} filteredList
*/
 export function useSearch(query, list = []) {
    const search = String(query || "").toLowerCase();
    const filteredList = useMemo(() => {
        return list.filter((item) => {
            const title = String(item?.title || "").toLowerCase();
            const description = String(item?.description || "").toLowerCase();
            const author = String(item?.author || "").toLowerCase();

            return (
                title.includes(search) ||
                description.includes(search) ||
                author.includes(search)
            );
        });
    }, [query, list]);
    return filteredList;
 }