import useSWR from 'swr';
import { fetcher } from '../api/fetcher';

export const useProduct = (id) => {
  const { data, error, isLoading, mutate } = useSWR(
    id ? `/products/${id}` : null,
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false
    }
  );

  return {
    product: data,
    error,
    isLoading,
    mutate
  };
};

export const useProducts = () => {
  const { data, error, isLoading, mutate } = useSWR('/products', fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false
    });
  console.log(data)
  return {
    products: data || [],
    error,
    isLoading,
    mutate
  };
};