import speech_recognition as sr
import pyaudio as pa

def mic_sr(r,mic):
    
    with mic as source:
        r.adjust_for_ambient_noise(source)
        audio = r.listen(source)
    
    try:
        r.recognize_google(audio)
    except sr.UnknownValueError:
        print("Google could not understand")
        

def file_sr(r,file_inp):
    file = file_inp
    with file as source:
        r.adjust_for_ambient_noise(source)
        audio = r.record(source)
    try:
        
        # with open("transcript.txt", "w") as f:
            
        #     f.write(r.recognize_google(audio))
        #     f.close()
        result = r.recognize_google(audio)
        print("\naudio successfully processed\n")
        return result
    except sr.UnknownValueError:
        print("There was an error")
    except sr.RequestError  as e:
        print("Could not request results from Google Speech Recognition service; {0}".format(e))


# def write_to_file(input):
#     """write the transcription to a text document""" 
#     file = "transcript.txt"
#     try:
#         with open(file, "w") as f:
#             f.write(input)
#             f.close
#     except:
#         print("meh")
        

    
 
if __name__ == "__main__":
    r = sr.Recognizer()
    file_inp = sr.AudioFile(input("Enter your file: "))
    file_sr(r, file_inp)
# elif choice == "1":
#     file_inp = input("What is your file called? ")
#     r = sr.Recognizer()
#     print(file_sr())


