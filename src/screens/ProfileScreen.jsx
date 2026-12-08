import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { globalColor } from "../globalStyles.js";
import { FontAwesome6, MaterialIcons } from "@expo/vector-icons";

export default function ProfileScreen() {

const navigation = useNavigation();

function Divider() {
    return <View style={styles.divider} />
}
// todo - weekly monthly analyze for completed tasks
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    Profile Settings
                </Text>
                <Divider />
            </View>
            <View style={{gap: 16}}>
                <TouchableOpacity style={styles.actions} onPress={() => navigation.navigate("MyCategories")}>
                    <View style={{flexDirection: 'row', gap: 16,}}>
                        <FontAwesome6 name="list-alt" size={20} color='orange' />
                        <Text style={{fontSize: 18, fontWeight: 'bold'}}>Edit My Categories</Text>
                    </View>                    
                    <MaterialIcons name="chevron-right" size={25} color='black' />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actions} onPress={() => navigation.navigate("ThemeEditorScreen")}>
                    {/* <FontAwesome6 name="palette" size={25} color='black' /> */}
                    <View style={{flexDirection: 'row', gap: 16,}}>
                        <Text style={{fontSize: 20}}>🎨</Text>
                        <Text style={{fontSize: 18, fontWeight: 'bold'}}>Edit theme</Text>                        
                    </View>

                    <MaterialIcons name="chevron-right" size={25} color='black' />
                </TouchableOpacity>                
            </View>                
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
    },

    header: {
        flexDirection: 'column',
        alignItems: 'center',

        marginTop: 20,
        marginBottom: 20,
    },
    
    divider: { 
        height: 1,
        width: '100%',
        backgroundColor: "#7e8080", 
        marginVertical: 18
    },    

    title: {
        fontSize: 28,
        fontWeight: '700',
    },

    subTitle: {
        fontSize: 15,
        fontWeight: '600',
    },

    textInput: {
        height: 60,
        borderWidth: 1,
        borderRadius: 8,
    },

    save: {
        fontSize: 18,
        fontWeight: '700',
        color: globalColor.orange
    },


    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    
    categoryButton: {
        backgroundColor: '#f8873d',
        borderRadius: 20,
        paddingHorizontal: 11,
        paddingVertical: 8,
    },
})
