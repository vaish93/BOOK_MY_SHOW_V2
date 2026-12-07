import { useCallback, useReducer } from "react";

const httpReducer = (state, action) => {
    if (action.type === 'PENDING') {
        return {
            data: null,
            isLoading: true,
            error: null
        }
    }

    if (action.type === 'SUCCESS') {
        return {
            data: action.payload,
            isLoading: false,
            error: null
        }
    }

    if (action.type === 'ERROR') {
        return {
            data: null,
            error: action.error,
            isLoading: false

        }
    }

    throw new Error('Invalid Event');

}

const useHttp = (requestFunction, startsWithPending = false) => {
    const [httpState, dispatch] = useReducer(httpReducer, {
        data: null,
        isLoading: startsWithPending,
        error: null
    });

    const sendRequest = useCallback(async (...requestData) => {
        try {
            dispatch({ type: 'PENDING' });
            const data = await requestFunction(...requestData);
            dispatch({ type: 'SUCCESS', payload: data.payload })
        } catch (err) {
            dispatch({ type: 'ERROR', error: err.response?.data?.message || err.message || 'Something went wrong' });
        }
    }, [requestFunction]);

return { ...httpState, sendRequest };
}
export default useHttp;
