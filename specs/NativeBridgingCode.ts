/**
 * Codegen Turbo Module spec for NativeBridgingCode.
 * File must live under `specs/` and be prefixed with `Native`.
 */
import type {TurboModule} from 'react-native';
import {TurboModuleRegistry} from 'react-native';

export interface Spec extends TurboModule {
  passString(str: string): Promise<string>;
  bothClassifyAndCallback(img: string): Promise<string>;
  makeApiCall(url: string): Promise<string>;
  showToast(message: string): void;
  examplePayment(
    strStart: string,
    donationId: string,
  ): Promise<ReadonlyArray<string>>;
  callExampleApi(url: string): Promise<ReadonlyArray<string>>;
}

const NativeBridgingCode =
  TurboModuleRegistry.get<Spec>('NativeBridgingCode') ?? null;

export default NativeBridgingCode;
