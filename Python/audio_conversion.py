from moviepy import *
import re
import fleep

def convert_mp3(filepath, mp3_filepath):
    """Converts an MKV file to MP3.

    Args:
        mkv_filepath: Path to the input MKV file.
        mp3_filepath: Path to save the output MP3 file.
    """
    try:
        video_clip = VideoFileClip(filepath)
        audio_clip = video_clip.audio
        audio_clip.write_audiofile(mp3_filepath)
        video_clip.close()
        audio_clip.close()
        print(f"Successfully converted '{filepath}' to '{mp3_filepath}'")
    except Exception as e:
         print(f"An error occurred: {e}")
def convert_wav(filepath, wav_filepath):
    """Converts file to wav"""
    try:
        audio_clip = AudioFileClip(filepath)
        audio_clip.write_audiofile(wav_filepath)
        audio_clip.close()
        print("\nconverted")
    except Exception as e:
        print(f"Error occured at {e}")
# def check_convert(file):
#     wav_match = re.match(".wav", file)
#     if wav_match == None:
#         convert_wav(file, "audio.wav")
#         return
# def check_convert(file):
    
#     with open(file, "rb") as f: #opens file and reads the extension using the fleep module 
#         info = fleep.get(f.read(128))
#     if info.extension != "wav": #if the format is not in .wav format, converts it and returns audio.wav in the placeholder, else itll just return the file.
#         return convert_wav(file, "audio.wav")
#     elif info.extension == "wav":
#         print("\nNo need for conversion")
#         return str(file)
def check_convert(file):
    with open(file, "rb") as f: #opens file and reads the extension using the fleep module 
        info = fleep.get(f.read(128))
        match = info.extension_matches("wav")
    if match == False: #if the format is not in .wav format, converts it and returns audio.wav in the placeholder, else itll just return the file.
        convert_wav(file, "audio.wav")
        return "audio.wav"
    elif match == True:
        print("\nNo need for conversion")
        return str(file)

# Example Usage
if __name__ == "__main__":
    file = input("Name of your file(ensure it is in dir): ")
    out_file = "audio.wav"
    #convert_mp3("defaultaudio.m4a","C:/Users/Cahie/Documents/School/Second Year/Semester II/NLP Second Sem/Showcase/defaultaudio.wav" )
    convert_wav(file,out_file)