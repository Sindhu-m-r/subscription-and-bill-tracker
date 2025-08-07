import { Subscription } from '../types/subscription';

const STORAGE_KEY = 'subscription-tracker-data';

const isValidSubscription = (sub: any): sub is Subscription => {
  return (
    sub &&
    typeof sub.id === 'string' &&
    typeof sub.name === 'string' &&
    typeof sub.amount === 'number' &&
    sub.amount > 0 &&
    typeof sub.startDate === 'string' &&
    !isNaN(new Date(sub.startDate).getTime()) &&
    typeof sub.months === 'number' &&
    sub.months > 0 &&
    Number.isInteger(sub.months)
  );
};

export const loadSubscriptions = (): Subscription[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) return [];
    
    // Filter out invalid subscriptions
    return parsed.filter(isValidSubscription);
  } catch (error) {
    console.error('Error loading subscriptions from localStorage:', error);
    return [];
  }
};

export const saveSubscriptions = (subscriptions: Subscription[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions));
  } catch (error) {
    console.error('Error saving subscriptions to localStorage:', error);
  }
};