import { LinkingOptions } from '@react-navigation/native';
import { RootStackParamList } from './types';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['virtualplatform://'],
  config: {
    screens: {
      QRCodeScreen: {
        path: 'event/:registrationId',
        parse: {
          registrationId: (id: string) => `${id}`,
        },
      },
  
    },
  },
};
