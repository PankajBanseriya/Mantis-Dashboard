import useSWR from 'swr';
import axios from 'axios';

const fetcher = (url) =>
  axios.get(url).then((res) => res.data);

export const useDashboardQuotes = () => {
  const { data, error, isLoading } = useSWR(
    'https://dummyjson.com/quotes',
    fetcher
  );

  return {
    quotes: data,
    error,
    isLoading
  };
};