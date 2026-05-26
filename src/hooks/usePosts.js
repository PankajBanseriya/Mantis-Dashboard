import useSWR from 'swr';
import axios from 'axios';

const fetcher = (url) =>
  axios.get(url).then((res) => res.data);

export const usePosts = () => {
  const { data, error, isLoading, mutate } =
    useSWR(
      'https://dummyjson.com/posts?limit=7',
      fetcher
    );

  return {
    posts: data?.posts || [],
    error,
    isLoading,
    mutate
  };
};