import type { ClientMessage, ServerMessage } from '../src/index.js';
function inspectClient(value: ClientMessage) {
  if (value.messageType === 'InputMove') {
    const x = value.payload.intent.x;
    // @ts-expect-error Client intent has no authoritative position.
    const position = value.payload.position;
    return [x, position];
  }
  return [];
}
function inspectServer(value: ServerMessage) {
  if (value.messageType === 'CommandResult' && value.payload.status === 'applied') {
    // @ts-expect-error Successful results cannot have an error code.
    const code = value.payload.errorCode;
    return [value.payload.revision, code];
  }
  return [];
}
void [inspectClient, inspectServer];
