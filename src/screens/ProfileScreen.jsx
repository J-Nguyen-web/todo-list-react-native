import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { globalColor } from "../globalStyles.js";

export default function ProfileScreen() {

const navigation = useNavigation();

function Divider() {
    return <View style={styles.divider} />
}

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    Profile Settings
                </Text>
                <Divider />
            </View>
            <View>
                <TouchableOpacity onPress={() => navigation.navigate("MyCategories")}>
                    <Text>Edit My Categories</Text>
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
        gap: 15,
    },
    
    categoryButton: {
        backgroundColor: '#f8873d',
        borderRadius: 20,
        paddingHorizontal: 11,
        paddingVertical: 8,
    },
})
