import useSWR from 'swr';
import axios from 'axios';

const fetcher = (url) =>
  axios.get(url).then((res) => res.data);

export const useDashboardProducts = () => {
  const { data, error, isLoading } = useSWR(
    'https://dummyjson.com/products',
    fetcher
  );

  return {
    products: data,
    error,
    isLoading
  };
};