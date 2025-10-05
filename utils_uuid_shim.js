// minimal uuid v4 shim used only for dev/demo when uuid package is not installed
export function v4(){
  return Math.random().toString(36).substring(2, 10) + "-" + Math.random().toString(36).substring(2,10);
}
