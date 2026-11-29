import { Image, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colours } from '../../src/constants/colours';

export default function banner(){
    const insets = useSafeAreaInsets();
    
    return(
        <View style={{ //BANNER+LOGO
            paddingTop: insets.top + 16,
            paddingBottom: 16,
            width : '100%',
            height : 132,
            backgroundColor : Colours.banner,
            justifyContent : 'center',
            alignItems : 'center',
        }}>
            <Image source={require('../../assets/images/LOGO-HORIZONTOL.png')} 
            style={{width : '100%', height : '100%', resizeMode : 'center'}} /> 
        </View>
    )
}