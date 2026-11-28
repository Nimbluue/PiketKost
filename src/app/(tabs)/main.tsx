import {StyleSheet, View, Image, Text, ScrollView} from 'react-native';
import {useRef, useEffect} from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {Colours} from '../../../src/constants/colours';
import { router, useRouter } from 'expo-router';
import Kalender from '@/components/kalender';
import { useState } from 'react';
import TugasKartu from '../../components/tugas-kartu';
import { DAFTAR_TUGAS } from '../../data/tugas';

export default function Main(){
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [selesai, setSelesai] = useState<number[]>([]);

    function toggle(id: number) {
    setSelesai(lama =>
        lama.includes(id) ? lama.filter(x => x !== id) : [...lama, id]
    );
    }

    return(
    <View style={{
        flex : 1,
        backgroundColor : Colours.background,
        }}>
        
        <View style={{ //BANNER+LOGO
            paddingTop: insets.top + 16,
            paddingBottom: 16,
            width : '100%',
            height : 132,
            backgroundColor : Colours.banner,
            justifyContent : 'center',
            alignItems : 'center',
        }}>
            <Image source={require('../../../assets/images/LOGO-HORIZONTOL.png')} 
            style={{width : '100%', height : '100%', resizeMode : 'center'}} /> 
        </View>

        <Text style={{
            marginTop : 16,
            fontSize : 32,
            fontFamily : 'Fredoka-Medium',
            color : Colours.ftitle,
            textAlign: 'center',
            }}>
            Kalender Piket
        </Text>

        <View style={{ width:'100%', paddingHorizontal: 16, marginTop:16, opacity:0.5 }}>
            <Kalender/>
        </View>
        
        <View style={{ paddingHorizontal:16, marginTop:16, flex:1}}>
            <Text style={{ fontFamily: 'Fredoka-Medium', fontSize: 28, color : Colours.ftitle}}>Piket Hari Ini :</Text>
            <ScrollView>
            {DAFTAR_TUGAS.map(t => (
            <TugasKartu 
                key={t.id}
                nama={t.nama}
                selesai={selesai.includes(t.id)}
                onToggle={() => toggle(t.id)}
            />
            ))}
            </ScrollView>
        </View>

    </View>
    

);}