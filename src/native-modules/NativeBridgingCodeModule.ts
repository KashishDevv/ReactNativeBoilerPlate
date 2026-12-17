/**
 * App-facing re-export of the Codegen Turbo Module.
 *
 * Spec + registry name live in `specs/NativeBridgingCode.ts` (Codegen source).
 *
 * Usage:
 *   import BridgingCodeModule from '@/native-modules/NativeBridgingCodeModule';
 *   const result = await BridgingCodeModule?.passString('Hello');
 */
export {default, type Spec} from '../../specs/NativeBridgingCode';
