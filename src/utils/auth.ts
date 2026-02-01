import * as SecureStore from 'expo-secure-store';

// Salvar o token
export async function saveAuth( id: string) {
  await SecureStore.setItemAsync('id_user', id);
}

// Ler o token
export async function getToken() {
  return await SecureStore.getItemAsync('access_token');
}
// Ler o slug
export async function getId() {
  return await SecureStore.getItemAsync('id_user');
}

// Apagar o token e userslug
export async function deleteToken() {
  await SecureStore.deleteItemAsync('id_user')
}

// Ler o bording
export async function GetOnBoarding() {
  return await SecureStore.getItemAsync('onBoarding');
}

// salvar o bording
export async function SetOnBoarding() {
  return await SecureStore.setItemAsync('onBoarding', 'false');
}

// Remover o bording
export async function RemoveOnBoarding() {
  return await SecureStore.deleteItemAsync('onBoarding');
}