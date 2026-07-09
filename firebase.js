import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  getDoc,
  deleteDoc,
  query,
  where
} from 'firebase/firestore'
import { db } from './firebase'

const CreateNewResume = async (data) => {
  try {
    const docRef = await addDoc(collection(db, 'user-resumes'), data.data)
    return { data: { id: docRef.id } }
  } catch (error) {
    console.error('Error creating resume:', error)
    throw error
  }
}

const GetUserResumes = async (userEmail) => {
  try {
    const q = query(
      collection(db, 'user-resumes'),
      where('userEmail', '==', userEmail)
    )
    const querySnapshot = await getDocs(q)
    const resumes = []
    querySnapshot.forEach((doc) => {
      resumes.push({
        id: doc.id,
        documentId: doc.id, // Use document ID directly
        attributes: doc.data()
      })
    })
    return { data: { data: resumes } }
  } catch (error) {
    console.error('Error fetching resumes:', error)
    throw error
  }
}

const UpdateResumeDetail = async (resumeId, data) => {
  try {
    console.log('Updating resume with ID:', resumeId) // Debug log
    
    // Try direct document ID first
    const resumeRef = doc(db, 'user-resumes', resumeId)
    const docSnap = await getDoc(resumeRef)
    
    if (docSnap.exists()) {
      await updateDoc(resumeRef, data.data)
      return { data: 'success' }
    } else {
      // Fallback: try querying by resumeId field
      const q = query(
        collection(db, 'user-resumes'),
        where('resumeId', '==', resumeId)
      )
      const querySnapshot = await getDocs(q)
      
      if (!querySnapshot.empty) {
        const docId = querySnapshot.docs[0].id
        const resumeRefByQuery = doc(db, 'user-resumes', docId)
        await updateDoc(resumeRefByQuery, data.data)
        return { data: 'success' }
      } else {
        throw new Error(`Resume not found with ID: ${resumeId}`)
      }
    }
  } catch (error) {
    console.error('Error updating resume:', error)
    throw error
  }
}

const GetResumeById = async (resumeId) => {
  try {
    console.log('Fetching resume with ID:', resumeId) // Debug log
    
    // Try direct document ID first
    const resumeRef = doc(db, 'user-resumes', resumeId)
    const docSnap = await getDoc(resumeRef)
    
    if (docSnap.exists()) {
      console.log('Resume found by document ID')
      return { data: { data: { attributes: docSnap.data() } } }
    } else {
      console.log('Document not found by ID, trying resumeId field query')
      
      // Fallback: try querying by resumeId field
      const q = query(
        collection(db, 'user-resumes'),
        where('resumeId', '==', resumeId)
      )
      const querySnapshot = await getDocs(q)
      
      if (!querySnapshot.empty) {
        console.log('Resume found by resumeId field')
        const docData = querySnapshot.docs[0].data()
        return { data: { data: { attributes: docData } } }
      } else {
        console.error('Resume not found with either method')
        throw new Error(`Resume not found with ID: ${resumeId}`)
      }
    }
  } catch (error) {
    console.error('Error fetching resume by ID:', error)
    throw error
  }
}

const DeleteResumeById = async (resumeId) => {
  try {
    // Try direct document ID first
    const resumeRef = doc(db, 'user-resumes', resumeId)
    const docSnap = await getDoc(resumeRef)
    
    if (docSnap.exists()) {
      await deleteDoc(resumeRef)
      return { data: 'success' }
    } else {
      // Fallback: try querying by resumeId field
      const q = query(
        collection(db, 'user-resumes'),
        where('resumeId', '==', resumeId)
      )
      const querySnapshot = await getDocs(q)
      
      if (!querySnapshot.empty) {
        const docId = querySnapshot.docs[0].id
        await deleteDoc(doc(db, 'user-resumes', docId))
        return { data: 'success' }
      } else {
        throw new Error(`Resume not found with ID: ${resumeId}`)
      }
    }
  } catch (error) {
    console.error('Error deleting resume:', error)
    throw error
  }
}

export default {
  CreateNewResume,
  GetUserResumes,
  UpdateResumeDetail,
  GetResumeById,
  DeleteResumeById
}
