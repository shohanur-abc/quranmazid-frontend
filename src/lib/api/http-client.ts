import Axios, { AxiosRequestConfig } from 'axios';

const AXIOS_INSTANCE = Axios.create();

export const initApiClient = (baseURL: string) => {
    AXIOS_INSTANCE.defaults.baseURL = baseURL;
};

export const customInstance = <T>(config: AxiosRequestConfig): Promise<T> => {
    return AXIOS_INSTANCE(config).then(({ data }) => data as T);
};
