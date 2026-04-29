import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

type TextProps = TouchableOpacityProps & {
    textoDoBotao: string,

}

export function Button({textoDoBotao, ...rest}:TextProps){
    return(
        <TouchableOpacity style={style.botao} activeOpacity={0.9} {...rest}>
           <Text style={style.textoDoBotao}>{textoDoBotao} </Text>
        </TouchableOpacity>    
)

}

const style = StyleSheet.create({
    botao:{
        backgroundColor:'#000000',
        padding:12,
        alignItems:'center',
        borderRadius:12
    },

    textoDoBotao:{
        color:'#fff',
        fontSize:18,
        fontWeight:'bold'
    }
})