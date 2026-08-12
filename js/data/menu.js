import { MenuRepository } from './menuRepository.js';

const defaultRepository = new MenuRepository();

export async function fetchMenuData() {
    return defaultRepository.getMenuData();
}