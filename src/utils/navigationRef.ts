import {
  createNavigationContainerRef,
  CommonActions,
} from '@react-navigation/native';
import type { RootParamList } from '@/types/navigation';

export const navigationRef = createNavigationContainerRef<RootParamList>();

export function navigate<Name extends keyof RootParamList>(
  name: Name,
  params?: RootParamList[Name],
) {
  if (navigationRef.isReady()) {
    // @ts-expect-error — nested navigator navigate typing
    navigationRef.navigate(name, params);
  }
}

export function resetRoot(name: keyof RootParamList) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name }],
      }),
    );
  }
}
