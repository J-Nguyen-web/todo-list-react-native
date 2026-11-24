import { globalColor } from "../globalStyles.js";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { useCategories } from "../context/CategoryContext.js";
import CardCategoryOptions from "../components/CardCategoryOptions.jsx";
import { useNavigation } from "@react-navigation/native";
import { FlatList, StyleSheet, View, Text, TouchableOpacity } from "react-native";

export default function MyCategories() {

    const { categories } = useCategories();
    const navigation = useNavigation();
    
    return (
        <View style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Entypo name="chevron-thin-left" size={25} color='black' />
                    </TouchableOpacity>
                    <Text style={styles.title}>
                        My Categories
                    </Text>
                    <TouchableOpacity style={styles.save}>
                        <Text>
                            
                        </Text>
                    </TouchableOpacity>
                </View>
                <FlatList
                    data={categories}
                    keyboardShouldPersistTaps = 'always'
                    // по този начин keyboard-a не консумира touch-a само за скриване си,
                    // но позволява да са активни и другите части на екрана (ако се сложи вътре в card-a не работи, трябва да е в parent-a)
                    renderItem={({item}) => <CardCategoryOptions category={item}/>}
                    keyExtractor={(item) => item.id.toString()}
                />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
    },

    header : {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

        marginTop: 20,
        marginBottom: 20,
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