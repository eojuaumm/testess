import { Feather } from '@expo/vector-icons';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';

type InputProps= TextInputProps & {
    icon: keyof typeof Feather.glyphMap

}

export function Input({ icon,...rest}: InputProps){
    return( 
        <View style={style.caixinha}>
       <Feather name={icon} size={20} color='#4359a3'/> 
          <TextInput style={style.input} {...rest} /> 
        </View>
    )
}

const style = StyleSheet.create({
    caixinha:{
        flexDirection:'row',
        alignContent:'center',
        alignItems:'center',
        borderColor:'#2882cc',
        borderWidth:1,
        height:40,
        marginBottom:15,
        paddingHorizontal:12,
        borderRadius:10
    },

    input:{
        flex:1,
        fontSize:14
    }
})