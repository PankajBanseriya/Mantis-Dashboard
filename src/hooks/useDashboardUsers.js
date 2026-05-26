import useSWR from 'swr';
import axios from 'axios';

const fetcher = (url) =>
  axios.get(url).then((res) => res.data);

export const useDashboardUsers = () => {
  const { data, error, isLoading } = useSWR(
    'https://dummyjson.com/users',
    fetcher
  );

  return {
    users: data,
    error,
    isLoading
  };
};