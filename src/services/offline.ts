import AsyncStorage from '@react-native-async-storage/async-storage';

export interface OfflineData {
  listings: any[];
  user: any;
  lastSync: string;
  pendingActions: PendingAction[];
}

export interface PendingAction {
  id: string;
  type: 'create_listing' | 'update_listing' | 'delete_listing' | 'send_message';
  data: any;
  timestamp: string;
  retryCount: number;
}

export const offlineService = {
  // Save data for offline use
  async saveOfflineData(data: Partial<OfflineData>): Promise<void> {
    try {
      const existingData = await this.getOfflineData();
      const newData = { ...existingData, ...data, lastSync: new Date().toISOString() };
      await AsyncStorage.setItem('offline_data', JSON.stringify(newData));
    } catch (error) {
      console.error('Save offline data error:', error);
    }
  },

  // Get offline data
  async getOfflineData(): Promise<OfflineData> {
    try {
      const data = await AsyncStorage.getItem('offline_data');
      return data ? JSON.parse(data) : {
        listings: [],
        user: null,
        lastSync: new Date().toISOString(),
        pendingActions: []
      };
    } catch (error) {
      console.error('Get offline data error:', error);
      return {
        listings: [],
        user: null,
        lastSync: new Date().toISOString(),
        pendingActions: []
      };
    }
  },

  // Add pending action for when online
  async addPendingAction(action: Omit<PendingAction, 'id' | 'timestamp' | 'retryCount'>): Promise<void> {
    try {
      const data = await this.getOfflineData();
      const pendingAction: PendingAction = {
        ...action,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        retryCount: 0
      };

      data.pendingActions.push(pendingAction);
      await this.saveOfflineData(data);
    } catch (error) {
      console.error('Add pending action error:', error);
    }
  },

  // Process pending actions when online
  async processPendingActions(): Promise<{ success: number; failed: number }> {
    try {
      const data = await this.getOfflineData();
      let successCount = 0;
      let failedCount = 0;

      for (const action of data.pendingActions) {
        try {
          // Here you would call the actual API
          // For now, we'll simulate success
          await new Promise(resolve => setTimeout(resolve, 100));
          successCount++;
        } catch (error) {
          action.retryCount++;
          if (action.retryCount >= 3) {
            console.error('Failed to process action after 3 retries:', action);
            failedCount++;
          } else {
            // Keep for retry
            continue;
          }
        }
      }

      // Remove processed actions
      data.pendingActions = data.pendingActions.filter(action =>
        action.retryCount < 3 || failedCount === 0
      );

      await this.saveOfflineData(data);
      return { success: successCount, failed: failedCount };
    } catch (error) {
      console.error('Process pending actions error:', error);
      return { success: 0, failed: 0 };
    }
  },

  // Check if device is online
  async isOnline(): Promise<boolean> {
    try {
      // Simple connectivity check
      const response = await fetch('https://www.google.com', {
        method: 'HEAD',
        cache: 'no-cache'
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  },

  // Cache listings for offline viewing
  async cacheListings(listings: any[]): Promise<void> {
    try {
      await this.saveOfflineData({ listings });
    } catch (error) {
      console.error('Cache listings error:', error);
    }
  },

  // Get cached listings
  async getCachedListings(): Promise<any[]> {
    try {
      const data = await this.getOfflineData();
      return data.listings || [];
    } catch (error) {
      console.error('Get cached listings error:', error);
      return [];
    }
  },

  // Clear offline data
  async clearOfflineData(): Promise<void> {
    try {
      await AsyncStorage.removeItem('offline_data');
    } catch (error) {
      console.error('Clear offline data error:', error);
    }
  },

  // Get offline data size
  async getOfflineDataSize(): Promise<number> {
    try {
      const data = await AsyncStorage.getItem('offline_data');
      return data ? data.length : 0;
    } catch (error) {
      console.error('Get offline data size error:', error);
      return 0;
    }
  }
};