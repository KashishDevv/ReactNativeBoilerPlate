import React, { useMemo, useRef, useState, type ComponentRef } from 'react';
import { Keyboard, View, type TextInput } from 'react-native';
import { AuthShell } from '@/layouts/AuthShell';
import {
  AnimatedEntrance,
  Button,
  IconButton,
  Text,
  TextField,
} from '@/components/common';
import { Icons } from '@/components/icons';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';
import { useAppDispatch, useAppSelector, useHaptics } from '@/hooks';
import { clearAuthError, login } from '@/features/auth/authSlice';
import { createLoginStyles } from './Login.styles';
import {
  PASSWORD_MAX,
  USERNAME_MAX,
  validatePassword,
  validateUsername,
} from './loginValidation';

/** Public DummyJSON account — offered in development builds only. */
const DEMO_ACCOUNT = { username: 'emilys', password: 'emilyspass' };

export function LoginScreen() {
  const theme = useTheme();
  const styles = useMemo(() => createLoginStyles(theme), [theme]);
  const dispatch = useAppDispatch();
  const haptics = useHaptics();
  const isSubmitting = useAppSelector(s => s.auth.status === 'loading');
  const authError = useAppSelector(s => s.auth.error);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [usernameError, setUsernameError] = useState<string>();
  const [passwordError, setPasswordError] = useState<string>();

  const clearRequestError = () => {
    if (authError) {
      dispatch(clearAuthError());
    }
  };

  const onSubmit = () => {
    const nextUsernameError = validateUsername(username);
    const nextPasswordError = validatePassword(password);
    setUsernameError(nextUsernameError);
    setPasswordError(nextPasswordError);
    if (nextUsernameError || nextPasswordError) {
      haptics.error();
      return;
    }
    Keyboard.dismiss();
    dispatch(login({ username: username.trim(), password }));
  };

  return (
    <AuthShell
      footer={
        <>
          <Button
            testID="login-submit"
            title={strings.auth.loginCta}
            onPress={onSubmit}
            loading={isSubmitting}
          />
          {__DEV__ ? (
            <Button
              testID="login-demo"
              title={strings.auth.useDemo}
              variant="ghost"
              disabled={isSubmitting}
              onPress={() => {
                setUsername(DEMO_ACCOUNT.username);
                setPassword(DEMO_ACCOUNT.password);
                setUsernameError(undefined);
                setPasswordError(undefined);
                clearRequestError();
              }}
            />
          ) : null}
        </>
      }
    >
      <AnimatedEntrance>
        <View style={styles.headline}>
          <Text variant="display" accessibilityRole="header">
            {strings.auth.loginTitle}
          </Text>
          <Text color="textSecondary">{strings.auth.loginSubtitle}</Text>
        </View>
      </AnimatedEntrance>

      <View style={styles.form}>
        <TextField
          testID="login-username"
          label={strings.auth.usernameLabel}
          placeholder={strings.auth.usernamePlaceholder}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          textContentType="username"
          value={username}
          editable={!isSubmitting}
          onChangeText={text => {
            setUsername(text);
            setUsernameError(undefined);
            clearRequestError();
          }}
          // Leaving an untouched field empty isn't a mistake yet.
          onBlur={() => username && setUsernameError(validateUsername(username))}
          error={usernameError}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => passwordRef.current?.focus()}
          maxLength={USERNAME_MAX}
        />
        <TextField
          ref={passwordRef}
          testID="login-password"
          label={strings.auth.passwordLabel}
          placeholder={strings.auth.passwordPlaceholder}
          secureTextEntry={!passwordVisible}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="current-password"
          textContentType="password"
          value={password}
          editable={!isSubmitting}
          onChangeText={text => {
            setPassword(text);
            setPasswordError(undefined);
            clearRequestError();
          }}
          onBlur={() => password && setPasswordError(validatePassword(password))}
          error={passwordError}
          returnKeyType="go"
          onSubmitEditing={onSubmit}
          maxLength={PASSWORD_MAX}
          trailing={
            <IconButton
              accessibilityLabel={
                passwordVisible
                  ? strings.auth.passwordHide
                  : strings.auth.passwordShow
              }
              onPress={() => setPasswordVisible(visible => !visible)}
            >
              {passwordVisible ? (
                <Icons.EyeOff size={20} color={theme.colors.muted} />
              ) : (
                <Icons.Eye size={20} color={theme.colors.muted} />
              )}
            </IconButton>
          }
        />
        {authError ? (
          <View
            accessible
            accessibilityRole="alert"
            accessibilityLiveRegion="assertive"
            style={styles.formError}
          >
            <Icons.AlertTriangle size={18} color={theme.colors.error} />
            <Text color="error" style={styles.formErrorText}>
              {authError}
            </Text>
          </View>
        ) : null}
      </View>
    </AuthShell>
  );
}
