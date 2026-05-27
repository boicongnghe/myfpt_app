// index.js — Diem khoi dong cua ung dung Expo
//
// registerRootComponent thuc hien hai viec:
//   1. Goi AppRegistry.registerComponent('main', () => App) nhu React Native thuan
//   2. Dam bao moi truong duoc khoi tao dung, du chay tren Expo Go hay native build
import { registerRootComponent } from 'expo';

import App from './App';

registerRootComponent(App);
