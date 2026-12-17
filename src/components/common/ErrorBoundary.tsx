import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ErrorState } from './ErrorState';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';
import { logger } from '@/services/logger';

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
};

function CrashFallback({ onRetry }: { onRetry: () => void }) {
  const theme = useTheme();
  return (
    <View style={[styles.fallback, { backgroundColor: theme.colors.background }]}>
      <ErrorState
        title={strings.common.crashTitle}
        body={strings.common.crashBody}
        onRetry={onRetry}
      />
    </View>
  );
}

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    logger.error('render', error);
  }

  private reset = () => {
    this.setState({ hasError: false });
  };

  render() {
    return this.state.hasError ? (
      <CrashFallback onRetry={this.reset} />
    ) : (
      this.props.children
    );
  }
}

const styles = StyleSheet.create({
  fallback: {
    flex: 1,
    justifyContent: 'center',
  },
});
