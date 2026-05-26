import useSWR from 'swr';
import axios from 'axios';

const fetcher = (url) =>
  axios.get(url).then((res) => res.data);

export const useUsers = () => {
  const { data, error, isLoading, mutate } = useSWR(
    'https://dummyjson.com/users',
    fetcher
  );

  return {
    users: data?.users || [],
    error,
    isLoading,
    mutate
  };
};