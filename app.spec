# -*- mode: python ; coding: utf-8 -*-

block_cipher = None

a = Analysis(
    ['app1.py'],
    pathex=['C:\\manoj\\new\\New folder\\pos-restaurent'],  # Adjust to your project path
    binaries=[],
    datas=[
        ('C:\\manoj\\new\\New folder\\pos-restaurent\\dist', 'dist'),
        ('C:\\manoj\\new\\New folder\\pos-restaurent\\static', 'static'),
        ('C:\\manoj\\new\\New folder\\pos-restaurent\\config.json', '.'),
    ],
    hiddenimports=[
        'flask',
        'werkzeug',
        'jinja2',
        'pymongo',
        'bcrypt',
        'waitress',
    ],
    hookspath=[],
    runtime_hooks=[],
    excludes=['tkinter', 'PyQt5', 'numpy'],
    win_no_prefer_redirects=False,
    win_private_assemblies=False,
    cipher=block_cipher,
)

pyz = PYZ(a.pure, a.zipped_data, cipher=block_cipher)

exe = EXE(
    pyz,
    a.scripts,
    a.binaries,
    a.zipfiles,
    a.datas,
    [],
    name='flask_server',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,
    console=True,
    target_arch='x64',
)

coll = COLLECT(
    exe,
    a.binaries,
    a.zipfiles,
    a.datas,
    strip=False,
    upx=False,
    name='flask_server_dist'
)