import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function SubtaskCard({subtask}) {

    function Divider() {
        return <View style={styles.divider} />
    }

    async function handleOnComplete() {
        // const updatedSubtask = {
        //     ...subtask,
        //     completed: subtask.completed === 0 ? 1 : 0
        // }
        // await updatedSubtask(updatedSubtask, task.id)
    }

    return (
        <View style={{flexDirection: 'column'}}>
            <View style={styles.cardContainer}>
                <Pressable onPress={handleOnComplete}>
                    <Ionicons
                        name={subtask.completed ? "checkmark-circle" : "ellipse-outline"}
                        size={22}
                        color={subtask.completed ? "#50a353" : "#999"}
                    />
                </Pressable>
                <Text>{subtask.title}</Text>
            </View>
            <Divider />
        </View>
    )
}

const styles = StyleSheet.create ({
    cardContainer:{
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 20,
        gap: 6
    },

    divider: { 
        height: 1,
        width: '80%',
        backgroundColor: "#bfc6c6", //todo with the theme.color?
        marginVertical: 3,
        marginLeft: 20,
    },   
})