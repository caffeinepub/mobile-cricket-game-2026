import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetAllSettings() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['allSettings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSettings();
    },
    enabled: !!actor && !isFetching,
  });
}
