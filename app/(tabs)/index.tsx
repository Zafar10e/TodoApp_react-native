window.addEventListener = () => { };
window.removeEventListener = () => { };

import { createHomeStyles } from "@/assets/styles/home.styles";
import EmptyState from "@/components/emptyState";
import Header from "@/components/header";
import LoadingSpinner from "@/components/loadingSpinner";
import TodoInput from "@/components/todoInput";
import { api } from "@/convex/_generated/api";
import { Doc, Id } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from "react";
import { Alert, FlatList, KeyboardAvoidingView, Platform, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Todo = Doc<'todos'>


export default function Index() {
 const [editId, setEditId] = useState<Id<'todos'> | null>(null)
 const [editText, setEditText] = useState('')

 const { colors } = useTheme()
 const homeStyles = createHomeStyles(colors)
 const todos = useQuery(api.todos.getTodos)
 const toggleTodo = useMutation(api.todos.toggleTodo)
 const deleteTodo = useMutation(api.todos.deleteTodo)
 const updateTodo = useMutation(api.todos.updateTodo)

 const isLoading = todos === undefined
 if (isLoading) return <LoadingSpinner />

 const handleToggleTodo = async (id: Id<'todos'>) => {
  try {
   await toggleTodo({ id })
  } catch (error) {
   console.log('Err toggling todo', error)
   Alert.alert('Error', 'Failed to toggle todo')
  }
 }

 const handleDeleteTodo = async (id: Id<'todos'>) => {
  Alert.alert('Delete Todo', 'Are you sure to delete this todo..!', [
   { text: 'Cancel', style: 'cancel' },
   { text: 'Delete', style: 'destructive', onPress: () => deleteTodo({ id }) }
  ])
 }


 const handleEditTodo = (todo: Todo) => {
  setEditId(todo._id)
  setEditText(todo.text)
 }

 const handleSaveEdit = async () => {
  if (editId) {
   try {
    await updateTodo({ id: editId, text: editText.trim() })
    setEditId(null)
    setEditText('')
   } catch (error) {
    console.log('Err updating todo', error)
    Alert.alert('Err', 'Failed to update todo')
   }
  }
 }

 const handleCancelEdit = () => {
  setEditId(null)
  setEditText('')
 }


 const renderTodoItem = ({ item }: { item: Todo }) => {
  const isEditing = editId === item._id

  return (
   <View style={homeStyles.todoItemWrapper}>
    <LinearGradient
     colors={colors.gradients.surface}
     style={homeStyles.todoItem}
     start={{ x: 0, y: 0 }}
     end={{ x: 1, y: 1 }}
    >
     <TouchableOpacity
      style={homeStyles.checkbox}
      activeOpacity={0.7}
      onPress={() => handleToggleTodo(item._id)}
     >
      <LinearGradient
       colors={item.isCompleted ? colors.gradients.success : colors.gradients.muted}
       style={[
        homeStyles.checkBoxInner,
        { borderColor: item.isCompleted ? colors.text : colors.textMuted }
       ]}
      >
       {item.isCompleted && <Ionicons name="checkmark" size={20} color='#fff' />}

      </LinearGradient>
     </TouchableOpacity>

     {isEditing ? (

      <View style={homeStyles.editContainer}>
       <TextInput
        style={homeStyles.editInput}
        value={editText}
        onChangeText={setEditText}
        autoFocus
        multiline
        placeholder="Edit your todo..."
        placeholderTextColor={colors.textMuted}
       />
       <View style={homeStyles.editButtons}>
        <TouchableOpacity onPress={handleSaveEdit} activeOpacity={0.7}>
         <LinearGradient colors={colors.gradients.success} style={homeStyles.editButton}>
          <Ionicons name="checkmark" size={20} color='#fff' />
          <Text style={homeStyles.editButtonText}>Save</Text>
         </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleCancelEdit} activeOpacity={0.7}>
         <LinearGradient colors={colors.gradients.muted} style={homeStyles.editButton}>
          <Ionicons name="close" size={20} color='#fff' />
          <Text style={homeStyles.editButtonText}>Cancel</Text>
         </LinearGradient>
        </TouchableOpacity>
       </View>
      </View>

     ) : (

      <View style={homeStyles.todoTextContainer}>
       <Text
        style={[homeStyles.todoText,
        item.isCompleted && {
         textDecorationLine: 'line-through',
         color: colors.textMuted,
         opacity: 0.5,
        }
        ]}
       >
        {item.text}
       </Text>

       <View style={homeStyles.todoActions}>
        <TouchableOpacity
         onPress={() => { handleEditTodo(item) }}
         activeOpacity={0.7}>
         <LinearGradient
          colors={colors.gradients.warning}
          style={homeStyles.actionButton}
         >
          <Ionicons name="pencil" size={18} color='#fff' />
         </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
         onPress={() => { handleDeleteTodo(item._id) }}
         activeOpacity={0.7}
        >
         <LinearGradient
          colors={colors.gradients.dangar}
          style={
           homeStyles.actionButton
          }
         >
          <Ionicons name="trash" size={16} color='#fff' />
         </LinearGradient>
        </TouchableOpacity>
       </View>
      </View>
     )}
    </LinearGradient>
   </View>
  )
 }


 return (
  <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
   <StatusBar barStyle={colors.statusBarStyle} backgroundColor={colors.bg} />
   <SafeAreaView />

   <Header />

   <TodoInput />

   <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
   >
    <FlatList
     data={todos}
     renderItem={renderTodoItem}
     keyExtractor={item => item._id}
     contentContainerStyle={homeStyles.todoListContent}
     ListEmptyComponent={<EmptyState />}
     showsVerticalScrollIndicator={false}
    />
   </KeyboardAvoidingView>

  </LinearGradient>

 );
}

