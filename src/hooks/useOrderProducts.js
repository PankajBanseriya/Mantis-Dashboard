import useSWR from 'swr';
import axios from 'axios';

const fetcher = (url) =>
  axios.get(url).then((res) => res.data);

export const useOrderProducts = () => {
  const { data, error, isLoading, mutate } =
    useSWR(
      'https://dummyjson.com/products?limit=10',
      fetcher
    );

  return {
    products: data?.products || [],
    error,
    isLoading,
    mutate
  };
};