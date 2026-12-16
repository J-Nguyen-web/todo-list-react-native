import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useTasks } from "../context/TaskContext.js";

export default function SubtaskCard({subtask}) {

    const { updateSubtask } = useTasks();

    function Divider() {
        return <View style={styles.divider} />
    }

    async function handleOnComplete() {
        const updatedSubtask = {
            ...subtask,
            completed: subtask.completed === 0 ? 1 : 0
        }
        await updateSubtask(updatedSubtask, subtask.id)
    }

    return (
        <View style={{flexDirection: 'column'}}>
            <View style={styles.cardContainer}>
                <Pressable onPress={handleOnComplete} style={{flexDirection: 'row', gap: 9}}>
                    <Ionicons
                        name={subtask.completed ? "checkmark-circle" : "ellipse-outline"}
                        size={22}
                        color={subtask.completed ? "#50a353" : "#999"}
                    />
                    <Text>{subtask.title}</Text>
                </Pressable>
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