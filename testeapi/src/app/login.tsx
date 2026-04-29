import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export default function Login(){
    
    function Entrar() {};

    return(
    
        <ImageBackground style={style.pf} blurRadius={2}>
        <Image style={style.logo} />
        <View style={style.card}>
          <Text style={style.titulo}>Entrar</Text>
          <Text style={style.subtitulo}>Acesse com e-mail e senha</Text>
        <View style={style.form}>
          <Input icon='mail' />
          <Input icon='lock' />
          <Button textoDoBotao='Entrar' onPress={Entrar} />
          
        </View>
        </View>
        </ImageBackground>

    )
}

const style = StyleSheet.create({
    pf:{
        flex:1,
        justifyContent:'center',
        resizeMode:'contain',
        padding:20,
        backgroundColor: '#7db6d1',
        opacity:0.7
    
    },

    logo:{
        width:200,
        height:200,
        resizeMode:'contain',
        alignSelf:'center'
    },

    card:{
        backgroundColor:'#cbb1ec',
        borderRadius: 25,
        padding: 30,
        shadowColor:'#a487c9',
        shadowRadius:10,
        elevation:50
    },

    titulo:{
        fontSize:30,
        fontWeight:'700'
    },

    subtitulo:{
        fontSize:20,
        fontWeight:400,
        color:'#111',
    },

    form:{
        marginTop:20,
        gap:2
    },
})