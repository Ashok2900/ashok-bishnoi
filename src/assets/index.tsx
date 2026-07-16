import { ImageSourcePropType } from 'react-native';

type ImageMap = {
  annual: ImageSourcePropType;
  cloud: ImageSourcePropType;
  ml: ImageSourcePropType;
  react: ImageSourcePropType;
  jane: ImageSourcePropType;
  john: ImageSourcePropType;
  sarah: ImageSourcePropType;
  alex: ImageSourcePropType;
  davi: ImageSourcePropType;
  lisa: ImageSourcePropType;
  background: ImageSourcePropType;
  noEventIcon: ImageSourcePropType;
};

const ImagePath: ImageMap = {
  annual: require('./images/annual.jpg'),
  cloud: require('./images/cloud.jpg'),
  ml: require('./images/ml.jpg'),
  react: require('./images/react.jpg'),
  jane: require('./images/jane.jpg'),
  john: require('./images/john.jpg'),
  sarah: require('./images/sarah.jpg'),
  alex: require('./images/alex.jpg'),
  davi: require('./images/davi.jpg'),
  lisa: require('./images/lisa.jpg'),
  background: require('./images/background.jpg'),
  noEventIcon: require('./images/no-eve.png')
};

export default ImagePath;
