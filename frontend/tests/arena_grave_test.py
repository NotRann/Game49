"""GRAVESIDE: DEAD ORBIT with the checks of arena_zero_test.py. arena_grave_test.py [http://localhost:8797] [--pics DIR]"""
import sys,os,subprocess
sys.exit(subprocess.call([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),"arena_zero_test.py"),*sys.argv[1:],"--map","graveside"]))
