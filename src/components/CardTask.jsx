import { Entypo, Ionicons, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, View, Text, Pressable, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTasks } from "../context/TaskContext.js";
import { useState } from "react";
import SubtaskCard from "./SubtaskCard.jsx";
import * as Progress from 'react-native-progress';

export default function CardTask({task, categories}) {
    if (!task || !categories) return null
    const [showSubtask, setShowSubtask] = useState(false);
    const { updateTask } = useTasks();
    const navigation = useNavigation();

    console.log(task)
    const category = categories.find( item => Number(item.id) === Number(task.categoryId) )
    const completedTaskCount = task.subtasks.filter(subtask => subtask.completed === 1).length
    const progress = (completedTaskCount / task.subtasks.length).toFixed(2)


    async function handleOnComplete() {
        const nextCompleted = task.completed === 0 ? 1: 0;

        const updatedTask = {
            ...task,
            completed: nextCompleted,
            subtasks: task.subtasks.map(subtask => ({...subtask, nextCompleted}))
        }
        await updateTask(updatedTask, task.id)
    }

    async function hadnleSubtaskUpdate(updatedSubtasks) {
        const allCompleted = updatedSubtasks.length > 0 && updatedSubtasks.every(subtask => subtask.completed === 1)
        const updatedTask = {
            ...task,
            completed: allCompleted ? 0 : 1,
            subtasks: updatedSubtasks
        };
        await updateTask(updatedTask, task.id)
    }
    
    function navigateToEditTask(){
        navigation.navigate("TaskCreateNavigator", {taskId: task.id})
    }

    return (    
        <View style={[styles.cardContainer, { borderLeftColor: category?.color }]}>
            <View style={styles.mainTask}>
                <View style={styles.leftPart}>
                    <Pressable onPress={handleOnComplete}>
                        <Ionicons
                            name={task.completed ? "checkmark-circle" : "ellipse-outline"}
                            size={28}
                            color={task.completed ? "#50a353" : "#999"}
                        />
                    </Pressable>

                    <Pressable style={styles.leftPart} onPress={navigateToEditTask}>
                        <View style={styles.icon}>
                            <Text style={{fontSize:22}}>{category?.icon}</Text>
                        </View>

                        <View style={styles.titleContainer}>
                            <Text style={{flexWrap: 'wrap'}}>{task.title}</Text>
                            <Text style={{ color: category?.color}}>{category?.name}</Text>
                        </View>
                    </Pressable>

                </View>
                <View style={styles.rightPart}>
                    {task.subtasks.length > 0 && (
                        <>
                            {!showSubtask && (
                            <TouchableOpacity onPress={() => setShowSubtask(prev => !prev)} style={{flexDirection: 'row'}}>
                                <Progress.Circle 
                                    size={33}
                                    progress={progress}
                                    formatText={(progress)=> `${Math.round(progress*100)}%`}
                                    showsText={true}
                                    textStyle={{fontSize: 10}}
                                    thickness={3}
                                    color={category?.color}
                                    unfilledColor="#dedede"
                                />
                                <Entypo name="chevron-small-right" size={25} color='gray' />
                            </TouchableOpacity>                    
                            )}

                            {showSubtask && (
                            <View>
                                <TouchableOpacity onPress={() => setShowSubtask(prev => !prev)}>
                                    <Entypo name="chevron-small-down" size={25} color='gray' />
                                </TouchableOpacity>
                            </View>                           
                            )}
                        </>
                    )}
                    <MaterialIcons name="drag-indicator" size={25} color='gray' />            
                </View>
            </View>
            {showSubtask && (
                <View style={styles.subtasks}>
                    <Progress.Bar 
                        size={33}
                        progress={progress}
                        width={300}
                        height={9}
                        formatText={(progress)=> `${Math.round(progress*100)}%`}
                        showsText={true}
                        textStyle={{fontSize: 10}}
                        style={{width: 300, marginLeft: 20}}
                        thickness={8}
                        color={category?.color}
                        unfilledColor="#dedede"
                        // borderWidth={0}
                    />
                    
                    <Text style={{
                            // position: 'absolute',
                            alignSelf: 'center',
                            fontSize: 9,
                            fontWeight: 'bold',
                            color: '#000'
                    }}>
                        {`${Math.round(progress*100)}%`}
                    </Text>
                    
                    {task.subtasks.map(subtask =>(
                        <SubtaskCard 
                            key={subtask.id}
                            subtask={subtask}
                        />
                    ))}                  
                </View>
            )}

        </View>
    );
}
// todo subtask view
const styles = StyleSheet.create({
    cardContainer: {
        flex:1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 18,
        borderWidth: 1,
        borderLeftWidth: 6,
        borderColor: '#bbbbbb',
        padding: 16,
        margin: 8,
        marginVertical: 3,

        // iOs
        shadowColor: '#000',
        shadowOffset: {
            width: 3,
            height: 3,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3,

        // android (combines all above)
        elevation: 3
    },
    mainTask: {
        flex:1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
    },

    subtasks: {
        width: '100%',
        marginTop: 10,
        gap: 6,
    },

    leftPart: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        textAlign: 'center',
        gap: 8,
        flex: 1,
        minWidth: 0,
    },

    icon: {
        width: 25,
        height: 25
    },

    titleContainer: {
        flex:1,
        minWidth: 0,
    },
    
    rightPart: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: 8,
        marginLeft: 8,
    }
})