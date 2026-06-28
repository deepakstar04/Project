import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
    let currencyCache = {};
    const [currencyInfo, setCurrencyInfo] = useState({});
    const [data, setData] = useState({});
    useEffect(() => {
        if (currencyCache[currency]) {
            setCurrencyInfo(currencyCache[currency]);
        } else {
            fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
                .then((res) => res.json())
                .then((res) => {
                    setCurrencyInfo(res[currency]);
                    currencyCache[currency] = res[currency];
                });
        }
    }, [currency]);
    console.log(data);
    return data;
}

export default useCurrencyInfo;